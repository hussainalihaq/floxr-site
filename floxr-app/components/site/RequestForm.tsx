'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { track } from '@vercel/analytics';
import { CTA, EMAIL, MAX_FILE_BYTES } from '@/lib/site';
import { uploadPdf, UploadRejected, type Upload } from './upload';

type Turnstile = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
};
declare global {
  interface Window { turnstile?: Turnstile }
}

type State =
  | { step: 'idle' }
  | { step: 'sending' }
  | { step: 'uploading'; percent: number }
  | { step: 'done'; email: string; withFile: boolean }
  | { step: 'error'; text: string }
  // The request itself has reached us; only the PDF is missing.
  | { step: 'file-error'; text: string; retry: boolean };

type Errors = Partial<Record<'name' | 'email' | 'projectName' | 'file', string>>;

export default function RequestForm({ uploads, uploadNote, siteKey }: { uploads: boolean; uploadNote: boolean; siteKey?: string }) {
  const [state, setState] = useState<State>({ step: 'idle' });
  const [errors, setErrors] = useState<Errors>({});
  const form = useRef<HTMLFormElement>(null);
  const status = useRef<HTMLDivElement>(null);
  const check = useRef<HTMLDivElement>(null);
  const checkId = useRef<string | undefined>(undefined);
  const checkToken = useRef('');
  const pending = useRef<{ file: File; upload: Upload; email: string } | null>(null);
  const busy = state.step === 'sending' || state.step === 'uploading';

  const show = (next: State) => {
    setState(next);
    requestAnimationFrame(() => status.current?.focus());
  };

  // Load the spam check only when someone starts the form, to keep the page fast.
  const loadCheck = () => {
    if (!siteKey || document.getElementById('turnstile-script')) return;
    const script = document.createElement('script');
    script.id = 'turnstile-script';
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.onload = () => {
      if (!check.current) return;
      checkId.current = window.turnstile?.render(check.current, {
        sitekey: siteKey,
        appearance: 'interaction-only',
        callback: (token: string) => { checkToken.current = token; },
        'expired-callback': () => { checkToken.current = ''; },
      });
    };
    document.head.appendChild(script);
  };

  const finish = (email: string, withFile: boolean) => {
    track('request_completed', { with_pdf: withFile });
    pending.current = null;
    show({ step: 'done', email, withFile });
  };

  async function sendFile() {
    const job = pending.current;
    if (!job) return;
    setState({ step: 'uploading', percent: Math.floor((job.upload.sent / job.file.size) * 100) });
    // Keep the phone's screen on; browsers pause uploads when it locks.
    const lock = await navigator.wakeLock?.request('screen').catch(() => null);
    try {
      await uploadPdf(job.file, job.upload, (percent) =>
        setState((s) => (s.step === 'uploading' && s.percent === percent ? s : { step: 'uploading', percent })));
      finish(job.email, true);
    } catch (error) {
      const rejected = error instanceof UploadRejected;
      show({
        step: 'file-error',
        retry: !rejected,
        text: rejected ? error.message : 'The connection dropped before the PDF finished uploading.',
      });
    } finally {
      lock?.release().catch(() => {});
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget);
    const value = (key: string) => String(data.get(key) ?? '').trim();
    const picked = data.get('file');
    const file = picked instanceof File && picked.size > 0 ? picked : null;

    const found: Errors = {};
    if (!value('name')) found.name = 'Enter your name.';
    if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value('email'))) found.email = 'Enter an email address like name@company.com.';
    if (!value('projectName')) found.projectName = 'Enter the project name.';
    if (file && !/\.pdf$/i.test(file.name)) found.file = 'Choose a PDF file.';
    else if (file && file.size > MAX_FILE_BYTES) found.file = 'This PDF is over 500 MB. Add a link instead.';
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setState({ step: 'sending' });
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: value('name'), company: value('company'), email: value('email'),
          projectName: value('projectName'), projectLink: value('projectLink'),
          message: value('message'), website: value('website'), turnstile: checkToken.current,
          file: file ? { name: file.name, size: file.size } : undefined,
        }),
      });
      const reply = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(reply.error || 'We couldn’t receive your request.');
      if (file && reply.upload) {
        pending.current = { file, email: value('email'), upload: { ...reply.upload, done: new Set(), sent: 0 } };
        await sendFile();
      } else if (file && reply.uploadFailed) {
        show({ step: 'file-error', retry: false, text: 'We couldn’t start the PDF upload.' });
      } else {
        finish(value('email'), false);
      }
    } catch (error) {
      if (checkId.current) window.turnstile?.reset(checkId.current);
      checkToken.current = '';
      const offline = error instanceof TypeError;
      show({ step: 'error', text: offline ? 'You seem to be offline. Check your connection and try again.' : (error as Error).message });
    }
  }

  if (state.step === 'done') {
    return (
      <div className="status" ref={status} tabIndex={-1} role="status">
        <h3>We have your request.</h3>
        <p>
          {state.withFile ? 'Your PDF arrived too. ' : ''}We’ll reply to {state.email}. To add anything, write to{' '}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </div>
    );
  }

  if (state.step === 'file-error') {
    return (
      <div className="status bad" ref={status} tabIndex={-1} role="alert">
        <h3>We have your request, but not the PDF.</h3>
        <p>
          {state.text} {state.retry ? 'You can carry on from where it stopped, or email' : 'Please email'} a link to the
          project book to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
        {state.retry && <button type="button" className="button" onClick={sendFile}>Continue the upload</button>}
      </div>
    );
  }

  const field = (name: keyof Errors, hint?: string) => ({
    name,
    id: `f-${name}`,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': [hint, errors[name] && `e-${name}`].filter(Boolean).join(' ') || undefined,
  });
  const problem = (name: keyof Errors) =>
    errors[name] && <p className="field-error" id={`e-${name}`}>{errors[name]}</p>;

  return (
    <form className="form" ref={form} onSubmit={submit} onFocus={loadCheck} noValidate aria-labelledby="request-title">
      <div className="pair">
        <div className="field">
          <label htmlFor="f-name">Name</label>
          <input {...field('name')} type="text" autoComplete="name" required maxLength={200} readOnly={busy} />
          {problem('name')}
        </div>
        <div className="field">
          <label htmlFor="f-company">Company <span className="opt">(optional)</span></label>
          <input id="f-company" name="company" type="text" autoComplete="organization" maxLength={200} readOnly={busy} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-email">Work email</label>
        <input {...field('email')} type="email" autoComplete="email" required maxLength={320} readOnly={busy} />
        {problem('email')}
      </div>
      <div className="field">
        <label htmlFor="f-projectName">Project name</label>
        <input {...field('projectName')} type="text" required maxLength={300} readOnly={busy} />
        {problem('projectName')}
      </div>
      <div className="field">
        <label htmlFor="f-link">Project book link <span className="opt">(optional)</span></label>
        <input id="f-link" name="projectLink" type="text" inputMode="url" autoCapitalize="none" spellCheck={false} maxLength={2000} readOnly={busy} />
      </div>
      {uploads ? (
        <div className="field">
          <label htmlFor="f-file">Or upload the project book <span className="opt">(optional)</span></label>
          <p className="hint" id="h-file">PDF, up to 500 MB. Stored privately.</p>
          <input {...field('file', 'h-file')} type="file" accept="application/pdf,.pdf" disabled={busy} />
          {problem('file')}
        </div>
      ) : uploadNote && (
        <p><mark className="fill">[PDF upload appears here once private storage is connected]</mark></p>
      )}
      <div className="field">
        <label htmlFor="f-message">Message <span className="opt">(optional)</span></label>
        <textarea id="f-message" name="message" maxLength={5000} readOnly={busy} />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Leave this empty</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div ref={check} />

      {state.step === 'error' && (
        <div className="status bad" ref={status} tabIndex={-1} role="alert">
          <h3>Your request wasn’t sent.</h3>
          <p>{state.text} You can also email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
        </div>
      )}
      {state.step === 'uploading' && (
        <div className="status">
          <label htmlFor="f-progress">Uploading your PDF: {state.percent}%</label>
          <progress id="f-progress" max={100} value={state.percent} />
          <p className="small-print">Keep this page open until it finishes.</p>
        </div>
      )}
      <p className="sr" role="status">
        {state.step === 'sending' ? 'Sending your request.' : ''}
        {state.step === 'uploading' ? `Upload ${Math.floor(state.percent / 25) * 25}% done.` : ''}
      </p>

      <div>
        <button type="submit" className="button" aria-disabled={busy} data-track="form">
          {state.step === 'sending' ? 'Sending…' : state.step === 'uploading' ? 'Uploading…' : CTA}
        </button>
      </div>
      <p className="small-print">
        We use this only to prepare your sample and reply to you. See <Link href="/privacy">Privacy</Link>.
      </p>
      <noscript>
        <p>This form needs JavaScript. You can email {EMAIL} instead.</p>
      </noscript>
    </form>
  );
}

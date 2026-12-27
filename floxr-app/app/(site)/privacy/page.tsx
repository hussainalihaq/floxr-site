import type { Metadata } from 'next';
import Fill, { When } from '@/components/site/Fill';
import { FOUNDER } from '@/lib/founder';
import { EMAIL } from '@/lib/site';
import { uploadsReady } from '@/lib/storage';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What Floxr collects when you request a sample, where your files go and how to have them deleted.',
  alternates: { canonical: '/privacy' },
  openGraph: { url: '/privacy' },
};

export default function Privacy() {
  return (
    <>
      <section className="panel page-head">
        <h1>Privacy</h1>
        <p className="lede">What we collect, where it goes and how to have it deleted.</p>
        <When value={FOUNDER.privacyDate}><p>In effect from <Fill>{FOUNDER.privacyDate}</Fill></p></When>
      </section>
      <div className="wrap prose">
        <h2>Who we are</h2>
        <p>
          Floxr <When value={FOUNDER.legalName}>(<Fill>{FOUNDER.legalName}</Fill>) </When>is based in{' '}
          <When value={FOUNDER.postalAddress}><Fill>{FOUNDER.postalAddress}</Fill>, </When>Lahore, Pakistan. Email{' '}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>

        <h2>What you send us</h2>
        <p>
          The request form collects your name, email and project name. If you add them, it also collects your
          company, a project book link, a message and any PDF you upload. We use these to prepare your sample and reply to
          you. We don’t sell them or use them for advertising.
        </p>

        <h2>Where your files go</h2>
        <p>
          {uploadsReady() &&
            'PDFs go straight from your browser to private storage. We open them through links that need a sign-in and expire after five minutes. '}
          We never give your files a public link. Floxr works from Pakistan, so your files are viewed from
          outside the United States. Our software also reads the project books you send, to find the documents
          they ask for.{' '}
          <When value={FOUNDER.fileAccess}>Who can open them: <Fill>{FOUNDER.fileAccess}</Fill>. </When>
          <When value={FOUNDER.aiUse}>AI: <Fill>{FOUNDER.aiUse}</Fill>.</When>
        </p>

        <h2>How long we keep them</h2>
        <p>
          <When value={FOUNDER.fileRetention}><Fill>{FOUNDER.fileRetention}</Fill>. </When>
          You can ask us to delete your files at any time.
        </p>

        <h2>Companies that process this data for us</h2>
        <ul>
          <li>Vercel: website hosting and visit statistics</li>
          <li>Supabase: database for form requests</li>
          <li>Zoho: email</li>
          {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && <li>Cloudflare Turnstile: spam check on the form</li>}
          <When value={FOUNDER.storageProvider}><li><Fill>{FOUNDER.storageProvider}</Fill></li></When>
        </ul>

        <h2>Visit statistics and spam checks</h2>
        <p>
          We count page views, button clicks and completed forms without cookies and without your name or
          email. To limit spam, we may store a scrambled version of your IP address with your request.
        </p>

        <h2>Ask us to delete your information</h2>
        <p>
          Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> to see, correct or delete anything you sent us.
        </p>
      </div>
    </>
  );
}

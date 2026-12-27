import type { Metadata } from 'next';
import Link from 'next/link';
import Fill from '@/components/site/Fill';
import RequestForm from '@/components/site/RequestForm';
import SampleTable from '@/components/site/SampleTable';
import HeroStart from '@/components/site/HeroStart';
import {
  CheckVisual, CloseoutVisual, CorrectionVisual, ListVisual, MarkedVisual, PrepareVisual, ProgressVisual, SendVisual,
} from '@/components/site/Visuals';
import { FOUNDER } from '@/lib/founder';
import { CTA, EMAIL } from '@/lib/site';
import { uploadsReady } from '@/lib/storage';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { url: '/' },
};

const DELIVERABLES = [
  { name: 'Document list', text: 'Every document the project book asks for, with the page number where it asks.', visual: <ListVisual /> },
  { name: 'Product sheets', text: 'Collected from manufacturers and marked to show the exact model and options you plan to use.', visual: <MarkedVisual /> },
  { name: 'Corrections', text: 'When a reviewer sends comments, we update the files for you to check again.', visual: <CorrectionVisual /> },
  { name: 'Weekly progress list', text: 'What is ready, what is in review and what we still need from you.', visual: <ProgressVisual /> },
  { name: 'Closeout pack', text: 'Manuals, warranties and final records, in the order the project book asks for.', visual: <CloseoutVisual /> },
];

const STEPS = [
  { name: 'Send the project book.', text: 'Share a link or upload the PDF. The mechanical sections are enough to start.', visual: <SendVisual /> },
  { name: 'We prepare the files.', text: 'We list what is required, collect the product sheets and mark them up.', visual: <PrepareVisual /> },
  { name: 'You check and submit.', text: 'You review every file, ask for changes and send it out under your company’s name.', visual: <CheckVisual /> },
];

const NOT_DONE = [
  ['Choose products', 'You decide what equipment goes in.'],
  ['Approve changes', 'That stays with you, the architect and the engineer.'],
  ['Sign for you', 'Your company signs and submits.'],
  ['Do engineering work', 'No design, calculations or stamped drawings.'],
];

export default function Home() {
  return (
    <>
      <section className="panel hero">
        <h1>You won the school job. We’ll prepare the paperwork.</h1>
        <p className="lede">
          Floxr prepares submittals and closeout documents for HVAC contractors. You review everything before
          it goes out.
        </p>
        <HeroStart />
      </section>
      <div className="hero-list wrap">
        <SampleTable compact />
      </div>

      {/* The action bar sticks to the bottom of the screen until the form arrives. */}
      <div className="follow">
      <section className="statement wrap" aria-label="Why Floxr exists">
        <p>
          <span>New technology went to the designers and the big builders.</span>{' '}
          <span>The contractors who do the work were left with binders and PDFs.</span>{' '}
          <span>Floxr is built for them.</span>
        </p>
      </section>

      <section className="wrap block" aria-labelledby="get-title">
        <h2 id="get-title">What you get</h2>
        <ul className="cards">
          {DELIVERABLES.map(({ name, text, visual }) => (
            <li key={name}>
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
              {visual}
            </li>
          ))}
        </ul>
      </section>

      <section id="how" className="wrap block" aria-labelledby="how-title">
        <h2 id="how-title">How it works</h2>
        <ol className="steps">
          {STEPS.map(({ name, text, visual }) => (
            <li key={name}>
              {visual}
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="sample" className="wrap block" aria-labelledby="sample-title">
        <h2 id="sample-title">See a sample</h2>
        <p className="intro">
          Each row names a required document and shows where the project book asks for it, so you can check
          our work.
        </p>
        <SampleTable />
      </section>

      <section id="pricing" className="wrap block" aria-labelledby="pricing-title">
        <h2 id="pricing-title">Pricing</h2>
        <dl className="prices">
          <div>
            <dt>First 10 documents</dt>
            <dd><strong>Free</strong> to see how we work</dd>
          </div>
          <div>
            <dt>Job paperwork</dt>
            <dd>From <strong>$395</strong> per job a month</dd>
          </div>
          <div>
            <dt>Closeout pack</dt>
            <dd><strong>$750</strong> per job</dd>
          </div>
        </dl>
      </section>

      <section className="row wrap" aria-labelledby="not-title">
        <h2 id="not-title">What we don’t do</h2>
        <dl className="ruled">
          {NOT_DONE.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="row wrap" aria-labelledby="questions-title">
        <h2 id="questions-title">Questions</h2>
        <div className="questions">
          <h3>Who checks the work?</h3>
          <p>
            We check each file before you see it: <Fill>{FOUNDER.whoChecks}</Fill>. Then you review it and
            decide what goes out.
          </p>
          <h3>Where are you based?</h3>
          <p>
            Floxr is based in Lahore, Pakistan. You can reach us:{' '}
            <Fill>{FOUNDER.workingHours}</Fill>. <Link href="/about">About Floxr</Link>.
          </p>
          <h3>How are my files handled?</h3>
          <p>
            Files sent through this site go into private storage and are never given a public link. Who can
            open them: <Fill>{FOUNDER.fileAccess}</Fill>. When they are deleted:{' '}
            <Fill>{FOUNDER.fileRetention}</Fill>. AI tools: <Fill>{FOUNDER.aiUse}</Fill>.{' '}
            <Link href="/privacy">Read the privacy page</Link>.
          </p>
          <h3>What if the architect asks for changes?</h3>
          <p>
            Send us the comments. We update the files and return them to you to check and resubmit.{' '}
            <Fill>{FOUNDER.architectChanges}</Fill>.
          </p>
        </div>
      </section>

      <p className="bar-cta">
        <Link href="/#request" className="button" data-track="follow-bar">{CTA}</Link>
      </p>
      </div>

      <section id="request" className="panel request" aria-labelledby="request-title">
        <h2 id="request-title">Get your first 10 documents free</h2>
        <p className="lede">
          Tell us about the job. We’ll prepare 10 documents from your project book for you to check.
        </p>
        <div className="card-form">
          <RequestForm uploads={uploadsReady()} siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} />
        </div>
        <p>
          Prefer email? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { CTA } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Floxr takes on submittals and closeout documents for US HVAC contractors, the companies new technology passed by.',
  alternates: { canonical: '/about' },
  openGraph: { url: '/about' },
};

const CHANGES = [
  ['Reading the whole project book to find what’s required', 'Software reads it, a person checks it, and you get a document list with page numbers'],
  ['Chasing product sheets one at a time', 'Sheets collected and marked for you to check'],
  ['Gathering warranties and manuals when the job is nearly over', 'One closeout pack, in the order the project book asks for'],
];

const PROJECTS = [
  ['WOVN', 'https://www.wovn.pk', 'Fashion search across Pakistani clothing brands.'],
  ['AmeerGlobal', 'https://ameerglobal.ca', 'Website and operations system for a trading company in Toronto.'],
  ['Juriq', 'https://juriq.app', 'Legal research software.'],
];

export default function About() {
  return (
    <>
      <section className="panel page-head">
        <h1>Built for the contractors new technology passed by.</h1>
        <p className="lede">
          Too much construction technology is made for designers and large builders. The contractor who installs
          the work still gets a thick project book and a deadline. Our software
          reads the book, and our people check the work before it reaches you.
        </p>
        <Link href="/#request" className="button" data-track="about">{CTA}</Link>
      </section>

      <section className="wrap block" aria-labelledby="change-title">
        <h2 id="change-title">What changes</h2>
        <div className="sheet">
          <table className="list two">
            <caption className="sr">The work today compared with Floxr</caption>
            <thead><tr><th scope="col">Today</th><th scope="col">With Floxr</th></tr></thead>
            <tbody>
              {CHANGES.map(([before, after]) => (
                <tr key={before}>
                  <td data-label="Today">{before}</td>
                  <td data-label="With Floxr"><strong>{after}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="row wrap" aria-labelledby="where-title">
        <h2 id="where-title">Where we work</h2>
        <p className="intro">
          Floxr is based in Lahore, Pakistan, and works for contractors in the United States. We don’t have a US
          office. You review and submit everything we prepare.
        </p>
      </section>

      <section className="row wrap" aria-labelledby="earlier-title">
        <h2 id="earlier-title">Earlier software projects</h2>
        <div>
          <p className="intro">We built these before Floxr moved into construction. They are not construction clients.</p>
          <dl className="ruled">
            {PROJECTS.map(([name, url, text]) => (
              <div key={name}>
                <dt><a href={url}>{name}</a></dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

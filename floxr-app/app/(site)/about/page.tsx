import type { Metadata } from 'next';
import Link from 'next/link';
import Fill from '@/components/site/Fill';
import { TEAM } from '@/lib/founder';
import { CTA } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About our team in Lahore, Pakistan',
  description:
    'Floxr is a small team in Lahore, Pakistan. We prepare submittals and closeout documents for US HVAC contractors.',
  alternates: { canonical: '/about' },
  openGraph: { url: '/about' },
};

const PROJECTS = [
  ['WOVN', 'https://www.wovn.pk', 'Fashion search across Pakistani clothing brands.'],
  ['AmeerGlobal', 'https://ameerglobal.ca', 'Website and operations system for a trading company in Toronto.'],
  ['Juriq', 'https://juriq.app', 'Legal research software.'],
];

export default function About() {
  return (
    <>
      <section className="page-head wrap">
        <h1>We are a small team in Lahore, Pakistan.</h1>
        <p className="lede">
          We prepare submittals and closeout documents for HVAC contractors in the United States. We don’t have
          a US office. You review and submit everything we prepare.
        </p>
      </section>

      <section className="row wrap" aria-labelledby="team-title">
        <h2 id="team-title">Who you’ll work with</h2>
        <ul className="team">
          {TEAM.map((p) => (
            <li key={p.name}>
              {p.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.photo} alt={p.name} width={120} height={150} />
              ) : (
                <div className="photo"><Fill>[Photo]</Fill></div>
              )}
              <div>
                <h3><Fill>{p.name}</Fill></h3>
                <p><Fill>{p.role}</Fill></p>
                <p><Fill>{p.bio}</Fill></p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="row wrap" aria-labelledby="earlier-title">
        <h2 id="earlier-title">Earlier software projects</h2>
        <div>
          <p className="intro">
            Before this, we built software. These are not construction clients.
          </p>
          <dl className="ruled">
            {PROJECTS.map(([name, url, text]) => (
              <div key={name}>
                <dt><a href={url}>{name}</a></dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <Link href="/#request" className="button" data-track="about">{CTA}</Link>
        </div>
      </section>
    </>
  );
}

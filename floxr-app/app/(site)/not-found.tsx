import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="panel page-head">
      <h1>We can’t find that page.</h1>
      <p className="lede">It may have moved when we changed this site.</p>
      <Link href="/" className="button">Go to the home page</Link>
    </section>
  );
}

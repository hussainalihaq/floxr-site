import { notFound } from 'next/navigation';

// With two root layouts, unknown addresses need a route to reach not-found.tsx.
export default function Missing() {
  notFound();
}

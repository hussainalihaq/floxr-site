import type { MetadataRoute } from 'next';
import { DESCRIPTION } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Floxr',
    short_name: 'Floxr',
    description: DESCRIPTION,
    start_url: '/',
    display: 'browser',
    background_color: '#F7F8F6',
    theme_color: '#F7F8F6',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  };
}

import type { ReactNode } from 'react';

/** Previews show founder placeholders. The live site leaves them out. */
const LIVE = process.env.VERCEL_ENV === 'production';
const missing = (value: string) => value.startsWith('[');

/** Shows a value, highlighted if it is still a "[...]" placeholder. */
export default function Fill({ children }: { children: string }) {
  if (!missing(children)) return <>{children}</>;
  return LIVE ? null : <mark className="fill">{children}</mark>;
}

/** Wraps a whole sentence that only makes sense once `value` is filled in. */
export function When({ value, children }: { value: string; children: ReactNode }) {
  return LIVE && missing(value) ? null : <>{children}</>;
}

export const showPlaceholders = !LIVE;

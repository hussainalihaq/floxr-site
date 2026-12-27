'use client';

import { CTA } from '@/lib/site';

/** Takes the project name, then carries it down to the request form. */
export default function HeroStart() {
  return (
    <form
      className="start"
      action="/#request"
      onSubmit={(e) => {
        e.preventDefault();
        const name = String(new FormData(e.currentTarget).get('project') ?? '').trim();
        const project = document.getElementById('f-projectName') as HTMLInputElement | null;
        if (project && name) project.value = name;
        document.getElementById('request')?.scrollIntoView();
        document.getElementById('f-name')?.focus({ preventScroll: true });
      }}
    >
      <label className="sr" htmlFor="start-project">Project name</label>
      <input id="start-project" name="project" type="text" placeholder="Which school job did you win?" maxLength={300} autoComplete="off" />
      <button type="submit" className="button" data-track="hero">{CTA}</button>
    </form>
  );
}

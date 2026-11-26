// @ts-check
import { defineConfig } from 'astro/config';
import moved from './src/data/moved-projects.json' with { type: 'json' };

// https://astro.build/config
export default defineConfig({
  site: 'https://davit-badalyan.github.io',

  // The single source of truth for the URL base path.
  // This repo is the GitHub user site `davit-badalyan/davit-badalyan.github.io`,
  // served from the domain root (https://davit-badalyan.github.io/), so the base is '/'.
  // All internal paths go through `withBase()` in src/utils/paths.ts, which reads
  // import.meta.env.BASE_URL — if the site ever moves to a subpath, only this line changes.
  base: '/',

  // Projects whose slug changed: the old /projects/<slug>/ address forwards to the new one
  // (src/data/moved-projects.json; the project sheet uses the same list for old #project= links).
  redirects: Object.fromEntries(
    Object.entries(moved).map(([from, to]) => [`/projects/${from}`, `/projects/${to}/`]),
  ),

  // Listen on all network interfaces in `npm run dev` / `npm run preview`, so the
  // site can be opened from a phone on the same Wi-Fi via the printed "Network" URL.
  // Has no effect on the static build or GitHub Pages.
  server: {
    host: true,
  },
});

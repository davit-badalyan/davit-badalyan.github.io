## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Project notes

Portfolio site for Davit Badalyan, served at https://davit-badalyan.github.io/ (GitHub user site). Astro with static output and TypeScript (strict). The only dependencies are `astro` and the Fontsource fonts.

### Where content lives

- `src/data/site.ts`: all site text and numbers (profile, about, experience, education, skills, companies, personal projects, hero stats). Never hardcode text in components. There is no phone number in the repo (see the CV below).
- `src/data/projects.ts`: featured projects ("Selected work"; the section is hidden while the list is empty).
- `src/data/personal.ts`: personal projects (Personal Projects grid, case study / demo pages).
- `src/data/armath.ts`: Armath AI projects (cards in the Armath AI accordion on Work, opened in the project sheet; no-JS page at `/projects/<slug>/`). Like `Project` plus `company`, `genre`, `game`, `links.website`, with its own media shape: each Highlights / Full item is `{ label, portrait?, landscape? }`, and the player's Portrait | Landscape switch picks the version (sized from its own width/height) and filters the playlist (an item recorded in one orientation only is listed under that one only). The details card has no Team cell (the accordion intro covers the team). In the accordion the first 6 cards show, then a More / Less toggle; cards in a company grid share the company's most common cover ratio (`cardFrameAr`). Kind tags have one colour each: Case Study `--accent`, Demo `--demo` (teal), Playable Ad `--playable` on `--playable-soft` (amber), Mobile Game `--mobile-game` on `--mobile-game-soft` (violet); see `kindOf()` in `src/utils/personal.ts` (commercial projects by `type`).
- `src/data/cassette.ts`: Cassette LLC projects, same `CommercialProject` type as Armath AI (cards in the Cassette LLC accordion, sheet, no-JS page; 3 cards, so no More / Less). Recorded on a phone, so everything is portrait only: each Highlights / Full item has only a `portrait` version, and the 6 screenshots are portrait (rows of 3, 2 below 640px). A project with no landscape video has no Portrait | Landscape switch (`hasOrientations()`). Commercial lists, media bases and kinds are combined in `src/utils/personal.ts` (`commercialVisible`, `mediaBase()`, `kindOf()`).
- `src/data/related.ts`: the related projects of a Resume entry (`relatedFor(id)`), shared by the About page and the CV so they can't drift: a company with projects on Work (Cassette LLC, Armath AI) gets a "Projects ↗" link next to Website / LinkedIn; personal projects pointing at the entry (thesis, test assignment, game jam) are the "RELATED …" line under it. It imports only data modules with explicit `.ts` extensions (the CV script loads it with plain Node).
- Skill items render in `site.ts` order (nothing is sorted in code), on the About page and in the CV.
- CV: generated from `site.ts` (+ icons, logos, fonts) by `npm run cv` (`scripts/cv/build-cv.mjs`, needs local Chrome). Re-run it after editing CV content. Its fonts are static files in `scripts/cv/fonts/` (Instrument Sans 400/600, JetBrains Mono 400/500, made from the Fontsource variable fonts by `make-static-fonts.py`): Chrome embeds variable fonts in a PDF as Type 3 fonts, which text extractors and ATS mis-read (missing spaces, split words). Kerning and ligatures are off in the CV for the same reason. It builds two versions:
  - `public/cv/davit-badalyan-cv.pdf` — the public CV the site links to, **without** the phone number.
  - `private/davit-badalyan-cv.pdf` — the same CV **with** the phone number, for sending directly.
  - The phone number lives only in `private/cv.json` (format: `scripts/cv/private.example.json`). Without that file only the public CV is built. `private/` is a git-ignored local folder outside `public/`; the phone must never appear in tracked files, `public/` or `dist/`.
- `public/favicon.ico` (root); `public/favicons/`: `favicon-16.png`, `favicon-32.png`, `apple-touch-icon.png` (linked in BaseLayout), `icon-192.png`, `icon-512.png` (not referenced; there is no web manifest).
- `public/images/profile/`: `avatar.jpg` (header), `profile.jpg` and `profile.webp` (the round photo in the About page's top card).
- `public/images/social/og-image.jpg`: social preview image (1200×630).
- `public/images/logos/` (company / school logos) and `public/images/icons/` (raster tech icons).

### Project media

Project media is not in this repo. It lives in separate public repos served by GitHub Pages, one folder per project slug:

- Personal projects: `davit-badalyan/portfolio-media-personal`, base URL `personalMediaBase` in `personal.ts` (`https://davit-badalyan.github.io/portfolio-media-personal/`).
- Armath AI: `davit-badalyan/portfolio-media-armath-ai`, base URL `armathMediaBase` in `armath.ts` (`https://davit-badalyan.github.io/portfolio-media-armath-ai/`).
- Cassette LLC: `davit-badalyan/portfolio-media-cassette-llc`, base URL `cassetteMediaBase` in `cassette.ts` (`https://davit-badalyan.github.io/portfolio-media-cassette-llc/`).

Every media URL is `${base}${slug}/${src}` (`mediaUrl()` in `src/utils/personal.ts`), and is **not** passed through `withBase()`. Each repo has an empty `.nojekyll`; Pages deploys from `main` / root.

**History: each media repo keeps exactly one commit, "Initial Commit".** Never add a second commit to a media repo. To update media, change the files, then:

```
git add -A
git commit --amend -m "Initial Commit"
git push --force origin main
git reflog expire --expire=now --all
git gc --prune=now
```

A project folder holds `cover.jpg`, `loop.mp4` (short, muted), `screenshots/01.jpg`, `02.jpg`, … and the player videos (`clips/`, `full/`, each `.mp4` with a `.jpg` poster). Armath AI videos come in `-portrait` / `-landscape` versions, and their 6 screenshots are 3 landscape then 3 portrait. Cassette LLC videos and screenshots are portrait only (`clips/01.mp4`, `full/01.mp4`, … with no suffix). Slugs are lowercase kebab-case; company ids are the `id` values in `site.ts` (`playrix`, `armnomads-games`, `cassette-llc`, `armath-ai`).

### Structure

```
.github/workflows/deploy.yml   Build and deploy to GitHub Pages
docs/                          Local-only folder (git-ignored): personal files and review/ (latest review summary + screenshots)
private/                       Local-only folder (git-ignored): cv.json (phone) and the private CV built by `npm run cv`
public/                        Static files copied as-is: favicon.ico, cv/ (public CV), favicons/, images/{profile,social,logos,icons}/ (project media is in the media repos)
scripts/cv/                    CV generator (build-cv.mjs), private.example.json (format of private/cv.json), fonts/ (static CV fonts + OFL licences)
src/components/                Header, Footer, ThemeToggle, HeroStats, CompanyAccordion, …
src/data/                      site.ts, projects.ts, personal.ts, armath.ts, cassette.ts, icons.ts, related.ts
src/layouts/BaseLayout.astro   <html>/<head> shell, theme script, SEO and social meta, ClientRouter
src/pages/                     index (Work), about (the Resume), resume (redirect), contact, 404, _about-legacy (hidden)
src/styles/global.css          Design tokens (light/dark), reset, shared UI classes, motion
src/utils/                     paths.ts (withBase), projects.ts (count helpers), personal.ts (project lists, media URLs, labels)
astro.config.mjs               site URL and base path
```

### Pages

- Navigation: Work · About · Contact.
- `/about/` (`src/pages/about.astro`) is the Resume: the same content as the CV, in the CV's design, with a round photo in the top card. Entry anchors: `/about/#<id>` (e.g. `#armath-ai`, `#npua-masters`); link to them, never to `/resume/`.
- `/resume/` (`src/pages/resume.astro`) only redirects to `/about/`, keeping the `#anchor` (inline script, meta refresh fallback, canonical to `/about/`, noindex), so old links keep working.
- `src/pages/_about-legacy.astro` is the previous About page, hidden: Astro doesn't build files starting with `_`, and nothing links to it. To restore it, rename it back and add it to `navItems` in `Header.astro`.

### Layout notes

- Paragraphs are justified at every width (no auto-hyphenation). `html` has `scrollbar-gutter: stable`, so pages don't shift sideways between long and short pages with classic scrollbars.
- The header's underline moves to the active link without animation.
- iOS WebKit stops clipping composited children (blur, `<video>`, opacity / transform animations) at rounded corners: rounded boxes that hold such media use `isolation: isolate` + `-webkit-mask-image: var(--round-clip)` (`.stage`, card surface, player, details card, viewer thumbs).
- Judge speed on the built site (`npm run build` + `npm run preview`, or the live site), not `npm run dev`: the dev server renders each page and module on request and is much slower, especially on a phone.

### Paths: always `withBase()`

`base` is `'/'` in `astro.config.mjs` and is the only place the base path is defined. Every internal `href`/`src` (links, images, CV, favicons) goes through `withBase()` from `src/utils/paths.ts`. Never write a hardcoded leading `/`. Project media is the exception: it has absolute URLs into the media repos (see Project media).

### Commands (Node `>=22.12.0`)

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at `http://localhost:4321/` |
| `npm run build` | Build into `./dist/` |
| `npm run preview` | Serve `./dist/` locally |
| `npm run cv` | Regenerate the CV PDF from `site.ts` |

### Deployment

A push to `main` runs the **Deploy to GitHub Pages** workflow (`withastro/action` then `actions/deploy-pages`). **Settings → Pages → Source** must be **GitHub Actions**; with "Deploy from a branch", GitHub runs a Jekyll build that fails.

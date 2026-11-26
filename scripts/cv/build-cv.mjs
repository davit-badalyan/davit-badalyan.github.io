// Builds the CV from the website's own data, so it always matches the site: text from
// src/data/site.ts, icons from src/data/icons.ts, logos from public/images/logos/, and the site's
// fonts as static files in scripts/cv/fonts/ (see fontFaces below). Two versions:
//
//   public  → public/cv/davit-badalyan-cv.pdf   (linked from the site; NO phone number)
//   private → private/davit-badalyan-cv.pdf     (same CV with the phone in the contact line). private/ is a
//             git-ignored local folder outside public/, so it is never committed or deployed. The phone
//             number lives only in private/cv.json — format in scripts/cv/private.example.json.
//             Without that file, only the public version is built.
//
//   npm run cv                         → both versions
//   npm run cv -- --out-dir review/    → both, written to review/ instead (nothing else is touched)
//   npm run cv -- --html out.html      → also keeps the generated public HTML (for checking the layout)
//
// Needs Google Chrome or Chromium (CHROME_PATH overrides the location) and Node ≥ 22.12 (the npm
// script passes --experimental-strip-types so the .ts data files can be imported directly).
// No dependencies: Chrome is driven over the DevTools protocol with Node's built-in WebSocket.

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const arg = (name) => {
  const index = process.argv.indexOf(name);
  return index > -1 && process.argv[index + 1] ? resolve(process.argv[index + 1]) : undefined;
};
const OUT_DIR = arg('--out-dir');
const PUBLIC_OUT = OUT_DIR ? join(OUT_DIR, 'davit-badalyan-cv.pdf') : join(ROOT, 'public/cv/davit-badalyan-cv.pdf');
const PRIVATE_OUT = OUT_DIR ? join(OUT_DIR, 'davit-badalyan-cv-private.pdf') : join(ROOT, 'private/davit-badalyan-cv.pdf');
const SITE_URL = 'https://davit-badalyan.github.io/';

// The phone number is private: only in private/cv.json (git-ignored folder), only in the private CV.
const PRIVATE_FILE = join(ROOT, 'private/cv.json');
const privateData = existsSync(PRIVATE_FILE) ? JSON.parse(readFileSync(PRIVATE_FILE, 'utf8')) : null;
const phone = typeof privateData?.phone === 'string' && privateData.phone.trim() ? privateData.phone.trim() : null;

const site = await import(pathToFileURL(join(ROOT, 'src/data/site.ts')).href);
const { iconFor } = await import(pathToFileURL(join(ROOT, 'src/data/icons.ts')).href);
// "Related" projects of an entry: the same data the About page renders (src/data/related.ts).
const { relatedFor } = await import(pathToFileURL(join(ROOT, 'src/data/related.ts')).href);
const { profile, socials, about, experience, education, skills, languages, softSkills, projectsSummary } = site;

// ---------------------------------------------------------------------------------------------
// Helpers

const esc = (text) =>
  String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const dataUri = (file, type) => `data:${type};base64,${readFileSync(file).toString('base64')}`;

let idCounter = 0;
/** Icon for a tech / tool / social / flag name, rendered like the site's TechIcon. */
function icon(name, size = 12, { flag = false } = {}) {
  const def = iconFor(name);
  if (!def) return '';
  const height = flag ? Math.round((size * 2) / 3) : size;
  if (def.svg && def.viewBox) {
    idCounter += 1;
    const ids = [...def.svg.matchAll(/id="([^"]+)"/g)].map((match) => match[1]);
    const body = ids.reduce(
      (svg, id) =>
        svg
          .replaceAll(`id="${id}"`, `id="${id}-${idCounter}"`)
          .replaceAll(`url(#${id})`, `url(#${id}-${idCounter})`)
          .replaceAll(`href="#${id}"`, `href="#${id}-${idCounter}"`),
      def.svg,
    );
    const svg = `<svg class="ic${def.mono ? ' ic--mono' : ''}" width="${size}" height="${height}" viewBox="${def.viewBox}"${flag ? ' preserveAspectRatio="xMidYMid slice"' : ''} aria-hidden="true">${body}</svg>`;
    return flag ? `<span class="flag" style="width:${size}px;height:${height}px">${svg}</span>` : svg;
  }
  if (def.image) {
    return `<img class="ic" src="${dataUri(join(ROOT, 'public', def.image), 'image/png')}" width="${size}" height="${size}" alt="">`;
  }
  if (def.monogram) {
    const colour = def.monogramColor ? `background:${def.monogramColor};color:#fff;` : '';
    return `<span class="ic mono-tile" style="width:${size}px;height:${size}px;font-size:${(size * 0.5).toFixed(1)}px;${colour}">${esc(def.monogram)}</span>`;
  }
  return '';
}

/** Line icons from src/components/Icon.astro (stroke style). */
const LINE = {
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
};
const lineIcon = (name, size = 12) =>
  `<svg class="ic ic--line" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LINE[name]}</svg>`;

const logo = (slug, size) =>
  `<img class="logo" src="${dataUri(join(ROOT, 'public/images/logos', `${slug}.png`), 'image/png')}" width="${size}" height="${size}" alt="">`;

const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;
const hostPath = (href) => href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

// ---------------------------------------------------------------------------------------------
// Sections

const contacts = [
  { icon: icon('Email', 12), html: link(`mailto:${profile.email}`, profile.email) },
  { icon: lineIcon('globe', 12), html: link(SITE_URL, hostPath(SITE_URL)) },
  ...socials.map((social) => ({ icon: icon(social.name, 12), html: link(social.href, social.handle) })),
];

// Header: centered in a light rounded panel. Name; then title · location (· phone, private CV only);
// then the contacts in one row. The phone sits in the title row, so the private CV's header is
// exactly as tall as the public one.
const sep = '<span class="head__sep" aria-hidden="true">·</span>';
const headerFor = (phoneNumber) => `
<header class="head">
  <h1>${esc(profile.name)}</h1>
  <div class="head__row">
    <p class="head__title">${esc(profile.title)}</p>${sep}
    <p class="head__loc"><span class="dot" aria-hidden="true"></span>${icon('flag-am', 15, { flag: true })}${esc(profile.location)}</p>${
      phoneNumber ? `${sep}
    <p class="head__phone">${lineIcon('phone', 12)}${link(`tel:${phoneNumber.replace(/[^\d+]/g, '')}`, phoneNumber)}</p>` : ''
    }
  </div>
  <ul class="contacts">
    ${contacts.map((item) => `<li>${item.icon}${item.html}</li>`).join('\n    ')}
  </ul>
</header>`;

const section = (label, body, cls = '') => `
<section class="section ${cls}">
  <h2 class="label">${esc(label)}</h2>
  ${body}
</section>`;

// About Me: all three paragraphs, in a card.
const aboutHtml = `<div class="card">${about.map((paragraph) => `<p>${esc(paragraph)}</p>`).join('\n')}</div>`;

const linkList = (links) =>
  links.length ? `<span class="entry__links">${links.map((item) => `${link(item.href, item.label)}<span class="arrow">↗</span>`).join('')}</span>` : '';

// Related projects of an entry (src/data/related.ts, as on the About page), on the live site:
// · a company's own projects (its accordion on Work) → "Projects ↗" next to Website / LinkedIn;
// · single projects (the thesis under Triada Studio and NPUA, …) → one compact line under the
//   entry: a muted "Related" label, then the project links.
const entryLinks = (entry) => [
  ...entry.links,
  ...relatedFor(entry.id)
    .filter((item) => item.kind === 'company')
    .map((item) => ({ href: `${SITE_URL}#${item.id}`, label: 'Projects' })),
];
const relatedLine = (entryId) => {
  const projects = relatedFor(entryId).filter((item) => item.kind === 'project');
  if (projects.length === 0) return '';
  const html = projects.map((item) => `${link(`${SITE_URL}projects/${item.slug}/`, item.title)}<span class="arrow">↗</span>`).join('');
  return `<p class="entry__related"><span class="entry__related-label">Related</span>${html}</p>`;
};

const workHtml = experience
  .map(
    (job) => `
<article class="entry">
  ${logo(job.logo, 26)}
  <div class="entry__body">
    <div class="entry__row"><h3>${esc(job.role)}</h3><span class="dates">${esc(job.dates)} · ${esc(job.duration)}</span></div>
    <div class="entry__row entry__row--sub"><span class="entry__org"><strong>${esc(job.company)}</strong><span class="entry__loc">${icon('location', 9)}${esc(job.location)}</span></span>${linkList(entryLinks(job))}</div>
    <ul class="entry__bullets">${job.bullets.map((bullet) => `<li>${esc(bullet)}</li>`).join('')}</ul>
    ${relatedLine(job.id)}
  </div>
</article>`,
  )
  .join('');

const educationHtml = education
  .map(
    (item) => `
<article class="entry entry--edu">
  ${logo(item.logo, 26)}
  <div class="entry__body">
    <div class="entry__row"><h3>${esc(item.title)}</h3><span class="dates">${esc(item.dates)} · ${esc(item.duration)}</span></div>
    <div class="entry__row entry__row--sub"><span class="entry__org"><strong>${esc(item.school)}</strong><span class="entry__loc">${icon('location', 9)}${esc(item.location)}</span></span>${linkList(entryLinks(item))}</div>
    <p class="entry__field"><span class="entry__field-label">Field of study</span>${esc(item.field)}</p>
    <ul class="entry__bullets">${item.bullets.map((bullet) => `<li>${esc(bullet)}</li>`).join('')}</ul>
    ${relatedLine(item.id)}
  </div>
</article>`,
  )
  .join('');

const items = (names) => `<ul class="items">${names.map((name) => `<li>${icon(name, 12)}${esc(name)}</li>`).join('')}</ul>`;
// Skills: two cards. The core groups as rows (label left, items right), then Familiar With, whose
// groups use the same two columns.
const skillsHtml = `<div class="skills">
<div class="card skills__main">${skills
  .filter((group) => !group.groups)
  .map((group) => `<div class="skill"><h3 class="label label--small">${esc(group.label)}</h3>${items(group.items)}</div>`)
  .join('')}</div>
${skills
  .filter((group) => group.groups)
  .map(
    (group) => `<div class="card skill--secondary">
  <h3 class="label label--small">${esc(group.label)}</h3>
  <dl class="subgroups">${group.groups
    .map((sub) => `<div class="subgroup"><dt>${esc(sub.label)}</dt><dd>${items(sub.items)}</dd></div>`)
    .join('')}</dl>
</div>`,
  )
  .join('')}</div>`;

// "Friendly · Punctual · …": items never split, and no line starts or ends with a " · " (same
// technique as the website's About page: each item draws its separator before it, and separators at the
// start of a line fall into a clipped gutter — see .soft__items below).
const inlineList = (list) => list.map((item) => `<span class="soft__item">${esc(item)}</span>`).join('');

// Languages & Soft Skills: three cards side by side (the website's About page has three columns).
const softHtml = `
<div class="soft">
  <div class="card">
    <h3>Language skills</h3>
    <p class="soft__line"><span class="muted">Mother tongue:</span> ${icon(languages.native, 15, { flag: true })}${esc(languages.native)}</p>
    <p class="soft__line"><span class="muted">Other:</span> ${languages.other.map((name) => `<span class="lang">${icon(name, 15, { flag: true })}${esc(name)}</span>`).join('')}</p>
  </div>
  <div class="card"><h3>Core Skills</h3><p class="muted soft__items">${inlineList(softSkills.core)}</p></div>
  <div class="card"><h3>Work Ethic</h3><p class="muted soft__items">${inlineList(softSkills.workEthic)}</p></div>
</div>`;

const projectsHtml = `<div class="card">
<p class="projects__text">${esc(projectsSummary.text)}</p>
<ul class="projects__links">
  <li>${lineIcon('globe', 12)}${link(SITE_URL, `${projectsSummary.portfolioLabel} · ${hostPath(SITE_URL)}`)}</li>
  ${projectsSummary.links.map((item) => `<li>${icon(item.icon, 12)}${link(item.href, item.label)}</li>`).join('\n  ')}
</ul></div>`;

// ---------------------------------------------------------------------------------------------
// Page

// Fonts: the site's fonts (Instrument Sans, JetBrains Mono) as STATIC files, one per weight, in
// scripts/cv/fonts/ (made from the Fontsource variable fonts by scripts/cv/fonts/make-static-fonts.py).
// Chrome embeds a variable font in a PDF as a Type 3 font (glyphs drawn as shapes, no space
// characters, loose glyph widths), so PDF readers mis-read the text: pdftotext -raw dropped every
// space, macOS Preview split words ("Playab le"). Static fonts are embedded as TrueType and read
// cleanly. The unicode ranges come from Fontsource's own CSS, so they match the site.
const FONT_DIR = join(ROOT, 'scripts/cv/fonts');
const fontFaces = (pkg, family, weights) => {
  const css = readFileSync(join(ROOT, 'node_modules/@fontsource-variable', pkg, 'wght.css'), 'utf8');
  const subsets = [...css.matchAll(/\/\* [\w-]+?-(latin(?:-ext)?)-wght-normal \*\/[^}]*?unicode-range: ([^;]+);/g)];
  if (subsets.length !== 2) throw new Error(`${pkg}: expected the latin and latin-ext ranges in wght.css, found ${subsets.length}`);
  return subsets
    .flatMap(([, subset, range]) =>
      weights.map((weight) => {
        const file = join(FONT_DIR, `${pkg}-${subset}-${weight}.woff2`);
        if (!existsSync(file)) throw new Error(`Missing font file ${file} (see scripts/cv/fonts/make-static-fonts.py)`);
        return `@font-face { font-family: '${family}'; font-style: normal; font-weight: ${weight}; font-display: block; src: url(${pathToFileURL(file).href}) format('woff2'); unicode-range: ${range}; }`;
      }),
    )
    .join('\n  ');
};
const pageFor = (phoneNumber) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(profile.name)} — CV</title>
<style>
  ${fontFaces('instrument-sans', 'Instrument Sans', [400, 600])}
  ${fontFaces('jetbrains-mono', 'JetBrains Mono', [400, 500])}

  /* Footer in the page margin: "Davit Badalyan · CV" left, "N / M" right.
     Spacing scale: page margins 8 / 12 / 10mm; containers 6px × 12px inside, 6px apart; sections
     10px apart with 6px under the label; entries 4px from their dividers. Body text 8.8pt, so that
     page 1 holds the header, About Me and every job whole. */
  @page {
    size: A4;
    margin: 8mm 12mm 10mm;
    @bottom-left { content: '${esc(profile.name)} · CV'; font: 7pt 'JetBrains Mono', monospace; color: #55524c; vertical-align: top; padding-top: 4mm; }
    @bottom-right { content: counter(page) ' / ' counter(pages); font: 7pt 'JetBrains Mono', monospace; color: #55524c; vertical-align: top; padding-top: 4mm; }
  }
  :root { --text: #141414; --muted: #55524c; --line: #dad7d0; --chip: #eeece7; --panel: #f1f0ec; --accent: #2f4bff; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  /* 1px side padding: a card's right edge would otherwise sit exactly on the edge of the printable
     area, where Chrome clips half of its border and the rounded corners. */
  body { padding: 0 1px; font: 400 8.8pt/1.5 'Instrument Sans', 'Helvetica Neue', sans-serif; color: var(--text); word-spacing: 0.02em; }
  /* No kerning or ligatures: kerned pairs ("Te", "To", "AW") are written to the PDF as glyph
     position shifts, which macOS Preview / PDFKit read as word breaks ("T echnology"). */
  body { font-variant-ligatures: none; font-kerning: none; font-feature-settings: "liga" 0, "kern" 0; }
  a { color: var(--accent); text-decoration: none; }
  ul { list-style: none; }
  .muted { color: var(--muted); }
  .ic { display: inline-block; flex: none; vertical-align: middle; }
  .ic--mono, .ic--line { color: var(--text); }
  .mono-tile { display: inline-flex; align-items: center; justify-content: center; border-radius: 2.5px; background: var(--text); color: #fff; font-weight: 600; line-height: 1; }
  .flag { position: relative; display: inline-block; flex: none; overflow: hidden; border-radius: 2px; vertical-align: middle; }
  .flag > svg { width: 100%; height: 100%; display: block; }
  .flag::after { content: ''; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 0.75px rgb(0 0 0 / 15%); }
  .logo { flex: none; border: 0.75px solid var(--line); border-radius: 7px; background: #fff; object-fit: cover; }

  /* Cards: the header panel's border and radius, on white. */
  .card { border: 0.75px solid var(--line); border-radius: 9px; padding: 6px 12px; break-inside: avoid; }
  /* Work Experience and Education: one card around the whole list, the dividers between entries
     inside it (none after the last). The entries themselves never split. */
  .card--list { padding: 0 12px; break-inside: auto; }
  .card--list > .entry:last-child { border-bottom: 0; }

  /* Header: centered, in a light panel */
  .head { padding: 10px 10px 9px; border: 0.75px solid var(--line); border-radius: 10px; background: var(--panel); text-align: center; }
  .head h1 { font-size: 25pt; line-height: 1.05; font-weight: 600; letter-spacing: -0.025em; word-spacing: 0.12em; }
  .head__row { display: flex; flex-wrap: wrap; justify-content: center; align-items: baseline; column-gap: 7px; margin-top: 2px; }
  .head__title { font-size: 11pt; color: var(--muted); }
  .head__sep { color: var(--muted); }
  .dot { width: 6px; height: 6px; flex: none; border-radius: 50%; background: var(--accent); }
  .head__loc, .head__phone { display: inline-flex; align-items: center; gap: 6px; font: 8.6pt 'JetBrains Mono', monospace; color: var(--muted); }
  .contacts { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 11px; margin-top: 5px; font: 7.5pt 'JetBrains Mono', monospace; }
  .contacts li { display: inline-flex; align-items: center; gap: 5px; }

  /* Sections: the label, then a hairline to the right edge */
  .section { margin-top: 10px; }
  .label { font: 500 8pt 'JetBrains Mono', monospace; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent); margin-bottom: 6px; break-after: avoid; }
  .label:not(.label--small) { display: flex; align-items: center; gap: 10px; }
  .label:not(.label--small)::after { content: ''; flex: 1; height: 0.75px; background: var(--line); }
  .label--small { font-size: 7.2pt; letter-spacing: 0.08em; color: var(--muted); margin-bottom: 5px; }
  p { hyphens: manual; }
  .about p { text-align: justify; line-height: 1.45; }
  .about p + p { margin-top: 2px; }

  /* Experience / education: a list with dividers; an entry never splits across pages. The logo is
     centred on the two heading rows (title, then company or school); everything below them (bullets,
     field of study, RELATED) runs the full width of the card, from the logo's left edge. */
  .entry { display: grid; grid-template-columns: 26px minmax(0, 1fr); column-gap: 11px; row-gap: 0; padding: 4px 0; border-bottom: 0.75px solid var(--line); break-inside: avoid; }
  .entry > .logo { grid-row: 1 / span 2; align-self: center; }
  .entry__body { display: contents; }
  .entry__body > .entry__row { grid-column: 2; }
  .entry__body > :not(.entry__row) { grid-column: 1 / -1; }
  .entry__row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
  .entry h3 { font-size: 10.2pt; font-weight: 600; line-height: 1.2; }
  .dates { flex: none; font: 8.2pt 'JetBrains Mono', monospace; color: var(--muted); white-space: nowrap; }
  .entry__row--sub { margin-top: 0; font-size: 8.9pt; }
  .entry__row--sub strong { font-weight: 600; }
  /* "Company   📍 Location": the location in the mono style of the dates, with a pin, so it reads as
     metadata rather than part of the company name. */
  .entry__org { display: inline-flex; align-items: center; gap: 8px; }
  .entry__loc { display: inline-flex; align-items: center; gap: 3px; font: 7.8pt 'JetBrains Mono', monospace; color: var(--muted); }
  .entry__loc .ic--mono { color: var(--muted); }
  .entry__links { display: inline-flex; gap: 8px; flex: none; font: 8pt 'JetBrains Mono', monospace; }
  .arrow { margin-left: 1px; font-size: 7.4pt; color: var(--accent); }
  /* "FIELD OF STUDY  Information Technology": a small muted label (as RELATED), then the field in
     the text colour, so it doesn't read like the muted bullets below it. */
  .entry__field { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; margin-top: 0; font-size: 8.9pt; }
  .entry__field-label { font: 7.2pt 'JetBrains Mono', monospace; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); }
  /* Work Experience and Education bullets: body text, justified. Each bullet is
     its own block, so it copies out of the PDF as its own line; the dot is drawn (not text), inline
     and not positioned: a positioned bullet would be painted after the rest of the page, so text
     readers (ATS) would get every entry's heading before its bullets. */
  .entry__bullets { margin-top: 2px; color: var(--muted); text-align: justify; line-height: 1.32; }
  .entry__bullets li { padding-left: 10px; }
  .entry__bullets li::before { content: ''; display: inline-block; width: 3px; height: 3px; margin: 0 7px 0 -8.5px; border-radius: 50%; background: currentColor; opacity: 0.6; vertical-align: 0.24em; }
  /* "Related  Shaders In Computer Graphics ↗": the Website / LinkedIn link style, after a small
     muted label. */
  .entry__related { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; margin-top: 1px; font: 8pt 'JetBrains Mono', monospace; }
  .entry__related-label { font-size: 7.2pt; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); }

  /* Skills: two cards. Rows of label (168px) + items, with dashed lines between rows. */
  .skills { display: flex; flex-direction: column; gap: 6px; }
  .skills__main { padding: 4px 12px; }
  /* Label and items are aligned by their first line: an item starts with an icon, so its baseline
     is the icon's bottom edge, not the text's. Each label is exactly one item line tall and centred
     in it (8.7pt / 7.9pt text × 1.5 line height), so it sits level with the item text, also beside
     a group that wraps (Art & Design). */
  .skill { display: grid; grid-template-columns: 168px minmax(0, 1fr); column-gap: 10px; align-items: start; padding: 2px 0; }
  .skill + .skill { border-top: 0.75px dashed var(--line); }
  .skill > .label--small { display: flex; align-items: center; height: calc(8.7pt * 1.5); margin: 0; }
  .items { display: flex; flex-wrap: wrap; gap: 3px 12px; }
  .items li { display: inline-flex; align-items: center; gap: 5px; font-size: 8.7pt; white-space: nowrap; }
  .skill--secondary .items li { font-size: 8.4pt; color: var(--muted); }
  .subgroups { display: flex; flex-direction: column; }
  .subgroup { display: grid; grid-template-columns: 168px minmax(0, 1fr); column-gap: 10px; align-items: start; padding: 2px 0; }
  .subgroup:first-child { padding-top: 0; }
  .subgroup:last-child { padding-bottom: 0; }
  .subgroup + .subgroup { border-top: 0.75px dashed var(--line); }
  /* Familiar With: each group's label left of its items, in site.ts order (7.9pt items, 8px apart).
     A group that wraps is split evenly across its lines (8 items → 4 + 4) by balanceFamiliarRows,
     with full-width breaks; a balanced list has no row gap and each break is the gap's height
     (3px), so its lines are as far apart as wrapped ones. */
  .subgroup .items { column-gap: 8px; }
  .subgroup .items li { font-size: 7.9pt; }
  .items--balanced { row-gap: 0; }
  .items--balanced .items__break { flex-basis: 100%; height: 3px; }
  .subgroup dt { display: flex; align-items: center; height: calc(7.9pt * 1.5); font-size: 8.4pt; }

  /* Languages & soft skills: three cards */
  .soft { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
  .soft h3 { font-size: 9.2pt; font-weight: 600; margin-bottom: 2px; }
  .soft__line { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 6px; }
  .lang { display: inline-flex; align-items: center; gap: 5px; margin-right: 6px; }
  .soft__items { --sep: 0.9em; display: flex; flex-wrap: wrap; column-gap: var(--sep); overflow: hidden; }
  .soft__item { margin-left: calc(-1 * var(--sep)); white-space: nowrap; }
  .soft__item::before { content: '·'; display: inline-block; width: var(--sep); text-align: center; }

  /* Projects: a card */
  .projects__text { color: var(--muted); text-align: justify; }
  .projects__links { display: flex; flex-wrap: wrap; gap: 5px 16px; margin-top: 7px; font: 8.4pt 'JetBrains Mono', monospace; }
  .projects__links li { display: inline-flex; align-items: center; gap: 6px; }
  .keep { break-inside: avoid; }
  /* Page 2 starts with Education: page 1 is the header, About Me and Work Experience. */
  .page-start { break-before: page; margin-top: 0; }
</style>
</head>
<body>
${headerFor(phoneNumber)}
${section('About Me', aboutHtml, 'about')}
${section('Work Experience', `<div class="card card--list">${workHtml}</div>`)}
${section('Education and Training', `<div class="card card--list">${educationHtml}</div>`, 'page-start')}
${section('Skills', skillsHtml)}
${section('Languages & Soft Skills', softHtml, 'keep')}
${section('Projects', projectsHtml, 'keep')}
</body>
</html>`;

// ---------------------------------------------------------------------------------------------
// Print with headless Chrome (DevTools protocol)

const chromeCandidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);
const chrome = chromeCandidates.find((candidate) => existsSync(candidate));
if (!chrome) throw new Error('Chrome / Chromium not found — set CHROME_PATH.');

const rasterizeMonograms = `(() => {
  for (const tile of document.querySelectorAll('.mono-tile')) {
    const r = tile.getBoundingClientRect(), cs = getComputedStyle(tile), k = 6;
    const c = document.createElement('canvas'); c.width = r.width * k; c.height = r.height * k;
    const g = c.getContext('2d'); g.scale(k, k);
    g.fillStyle = cs.backgroundColor; g.beginPath(); g.roundRect(0, 0, r.width, r.height, parseFloat(cs.borderRadius) || 0); g.fill();
    g.fillStyle = cs.color; g.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(tile.textContent, r.width / 2, r.height / 2 + 0.5);
    const img = new Image(); img.src = c.toDataURL('image/png'); img.width = r.width; img.height = r.height; img.className = 'ic'; img.alt = '';
    tile.replaceWith(img);
  }
  return true;
})()`;

// Familiar With groups that wrap: the same number of items on every line (8 items on 2 lines →
// 4 + 4) instead of a lone item on the last one. Runs on the print layout (see below), before
// printing; the breaks it adds are plain elements, so the PDF keeps them.
const balanceFamiliarRows = `(() => {
  const out = [];
  // No scrollbar while measuring: it would take ~15px of the printable width.
  const overflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';
  for (const list of document.querySelectorAll('.subgroup .items')) {
    const items = [...list.children];
    // A new line starts where an item begins below the bottom of the line so far (items on one
    // line can differ in height by a pixel, so their tops are not compared directly).
    let lines = 1;
    let lineBottom = items[0].getBoundingClientRect().bottom;
    for (const item of items.slice(1)) {
      const box = item.getBoundingClientRect();
      if (box.top >= lineBottom - 1) {
        lines += 1;
        lineBottom = box.bottom;
      } else lineBottom = Math.max(lineBottom, box.bottom);
    }
    if (lines < 2) continue;
    const perLine = Math.ceil(items.length / lines);
    list.classList.add('items--balanced');
    for (let index = perLine; index < items.length; index += perLine) {
      const br = document.createElement('li');
      br.className = 'items__break';
      br.setAttribute('aria-hidden', 'true');
      items[index].before(br);
    }
    const need = items.reduce((sum, item) => sum + item.getBoundingClientRect().width, 0) + parseFloat(getComputedStyle(list).columnGap) * (items.length - 1);
    out.push(list.closest('.subgroup').querySelector('dt').textContent + ': ' + items.length + ' items (' + Math.round(need) + ' of ' + Math.round(list.getBoundingClientRect().width) + 'px), ' + lines + ' lines, ' + perLine + ' per line');
  }
  document.documentElement.style.overflow = overflow;
  return out;
})()`;

// Printable width of the A4 page (210mm − 2 × 12mm margins) in CSS px, for measuring the layout.
const PRINT_WIDTH_PX = Math.round((186 * 96) / 25.4);

// File size in decimal kilobytes (1 KB = 1000 bytes), the way Finder and iOS show it (log only).
const sizeKB = (bytes) => Math.round(bytes / 1000);

const work = mkdtempSync(join(tmpdir(), 'cv-'));
const versions = [
  { name: 'public', out: PUBLIC_OUT, html: pageFor(null) },
  ...(phone ? [{ name: 'private', out: PRIVATE_OUT, html: pageFor(phone) }] : []),
];
versions.forEach((version, index) => {
  version.file = join(work, `cv-${index}.html`);
  writeFileSync(version.file, version.html);
});
if (arg('--html')) writeFileSync(arg('--html'), versions[0].html);

const port = 9500 + Math.floor(Math.random() * 400);
const proc = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${join(work, 'profile')}`, '--no-first-run', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

try {
  let target;
  for (let attempt = 0; attempt < 50 && !target; attempt++) {
    try {
      target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((entry) => entry.type === 'page');
    } catch {}
    if (!target) await sleep(200);
  }
  if (!target) throw new Error('Chrome did not start.');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((done) => ws.addEventListener('open', done, { once: true }));
  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { ok, fail } = pending.get(message.id);
      pending.delete(message.id);
      message.error ? fail(new Error(message.error.message)) : ok(message.result);
    }
  });
  const send = (method, params = {}) =>
    new Promise((ok, fail) => {
      id += 1;
      pending.set(id, { ok, fail });
      ws.send(JSON.stringify({ id, method, params }));
    });

  await send('Page.enable');
  for (const version of versions) {
    await send('Page.navigate', { url: pathToFileURL(version.file).href });
    await sleep(800);
    await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true });
    // Monogram tiles ("Px", "GL" …) become images, so text copied from the PDF (and read by
    // applicant-tracking systems) has only the real names, not "Px PixiJS".
    await send('Runtime.evaluate', { expression: rasterizeMonograms });
    // Lay the page out as it prints (print media, printable width) to see which rows wrap.
    await send('Emulation.setEmulatedMedia', { media: 'print' });
    await send('Emulation.setDeviceMetricsOverride', { width: PRINT_WIDTH_PX, height: 1100, deviceScaleFactor: 1, mobile: false });
    await sleep(100);
    const balanced = await send('Runtime.evaluate', { expression: balanceFamiliarRows, returnByValue: true });
    for (const line of balanced.result?.value ?? []) console.log(`  balanced: ${line}`);
    await send('Emulation.clearDeviceMetricsOverride');
    await send('Emulation.setEmulatedMedia', { media: '' });
    await sleep(200);
    const { data } = await send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true });
    const pdf = Buffer.from(data, 'base64');
    mkdirSync(dirname(version.out), { recursive: true });
    writeFileSync(version.out, pdf);
    const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
    console.log(`CV (${version.name}) written: ${version.out.replace(`${ROOT}/`, '')} — ${pages} pages, ${sizeKB(pdf.length)} KB`);
  }
  if (!phone) console.log('Note: private/cv.json not found (or has no "phone") — built the public CV only.');
  ws.close();
} finally {
  proc.kill();
  await sleep(300);
  rmSync(work, { recursive: true, force: true });
}

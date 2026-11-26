import { armathMediaBase, armathProjects, type CommercialProject, type MediaVideo, type OrientedVideo } from '../data/armath';
import { cassetteMediaBase, cassetteProjects } from '../data/cassette';
import { personalMediaBase, personalProjectsList, type Project as PersonalProject, type ProjectClip } from '../data/personal';
import { companies } from '../data/site';
import { withBase } from './paths';

/** Any project the site renders: a personal one or a commercial one (Armath AI, Cassette LLC).
 *  Commercial projects have their own media shape (every video in portrait and / or landscape). */
export type Project = PersonalProject | CommercialProject;

/** A commercial project (made at a company: Armath AI, Cassette LLC) — it has a `company`. */
export const isCommercial = (project: Project): project is CommercialProject => 'company' in project;

/** The companies entry a commercial project belongs to (id = Work page anchor). */
export const companyOf = (project: Project) =>
  isCommercial(project) ? companies.find((company) => company.name === project.company) : undefined;

/** First and last year of "2024–2026" / "2026" (any dash). */
const yearRange = (year: string): [number, number] => {
  const years = (year.match(/\d{4}/g) ?? ['0']).map(Number);
  return [Math.min(...years), Math.max(...years)];
};

/** Newest first: by the last year, then the first year (a project only in 2026 before one that ran
 *  2024–2026); equal years keep their data order (Array.prototype.sort is stable). */
const byYearDesc = (a: Project, b: Project): number => {
  const [aStart, aEnd] = yearRange(a.year);
  const [bStart, bEnd] = yearRange(b.year);
  return bEnd - aEnd || bStart - aStart;
};

/** Projects that may appear on the site (canShow "no" is never rendered), newest first. Every list
 *  (Work grid, filters, project sheet, prev / next, "N of M") follows this order. */
export const visibleProjects: PersonalProject[] = personalProjectsList
  .filter((project) => project.canShow !== 'no')
  .sort(byYearDesc);

/** Visible Demos (detailLevel "card"): open in the project sheet; static fallback page at /projects/<slug>/. */
export const demoProjects = visibleProjects.filter((project) => project.detailLevel === 'card');

/** Visible Case Studies: their own page at /projects/<slug>/. */
export const caseStudyProjects = visibleProjects.filter((project) => project.detailLevel === 'case-study');

/** Commercial projects shown on the Work page (each in its company's accordion), in data order
 *  (newest first within a company): Cassette LLC, then Armath AI (the accordion's company order). */
export const commercialVisible: CommercialProject[] = [...cassetteProjects, ...armathProjects].filter(
  (project) => project.canShow !== 'no',
);

/** Media repo base URL of each company (GitHub Pages of davit-badalyan/portfolio-media-<company id>). */
const companyMediaBase: Record<string, string> = {
  'Armath AI': armathMediaBase,
  'Cassette LLC': cassetteMediaBase,
};

/** Card frame ratio for a company's projects: their most common cover shape (Armath AI: 1280×590,
 *  Cassette LLC: 540×1128), so a cover of a slightly different shape (Candy Crush Soda, 1280×640)
 *  gets the same frame as its neighbours. Undefined for personal projects (each card keeps its own
 *  ratio). */
export const cardFrameAr = (project: Project): number | undefined => {
  if (!isCommercial(project)) return undefined;
  const ratios = commercialVisible
    .filter((other) => other.company === project.company)
    .map((other) => other.media.cover.width / other.media.cover.height);
  const count = (ar: number) => ratios.filter((other) => Math.abs(other - ar) < 0.01).length;
  return ratios.reduce((best, ar) => (count(ar) > count(best) ? ar : best));
};

/** Every project with a page at /projects/<slug>/ (personal first, then commercial). */
export const allProjects: Project[] = [...visibleProjects, ...commercialVisible];

/** Projects that open in the Work page's sheet: the personal demos and the commercial projects. */
export const sheetProjects: Project[] = [...demoProjects, ...commercialVisible];

/** The list a project's prev / next (and "N of M") cycles through: case studies, demos, or the
 *  projects of the same company. */
export const siblingsOf = (project: Project): Project[] =>
  isCommercial(project)
    ? commercialVisible.filter((other) => other.company === project.company)
    : project.detailLevel === 'case-study'
      ? caseStudyProjects
      : demoProjects;

/** Media repo of a project (GitHub Pages of davit-badalyan/portfolio-media-<personal|armath-ai|cassette-llc>). */
export const mediaBase = (project: Project): string => {
  if (!isCommercial(project)) return personalMediaBase;
  const base = companyMediaBase[project.company];
  if (!base) throw new Error(`${project.slug}: no media repo for company "${project.company}"`);
  return base;
};

/** Absolute URL of a project media file: `${base}${slug}/${src}` (src relative to the project's
 *  folder in its media repo). Not passed through `withBase`: the media is not part of this site. */
export const mediaUrl = (project: Project, src: string): string => `${mediaBase(project)}${project.slug}/${src}`;

/** Page URL of a project (a case study, or a demo's no-JS fallback page). */
export const projectUrl = (project: Project): string => withBase(`projects/${project.slug}/`);

/** "Master's Thesis · 2024–2026" */
export const metaLine = (project: Project): string => `${project.context} · ${project.year}`;

/** Card meta: "Test Assignment · Voodoo · 2026" — the related company (e.g. Triada Studio) or the
 *  client, when there is one. */
export const cardMetaLine = (project: Project): string =>
  isCommercial(project)
    ? // Inside its company's accordion the company name is redundant: "Match-3 · 2022".
      [project.genre, project.year].filter(Boolean).join(' · ')
    : [project.context, project.related?.[0]?.short ?? project.related?.[0]?.company ?? project.client, project.year]
        .filter(Boolean)
        .join(' · ');

/** UI name of a project's kind: "Case Study" / "Demo" (personal, by detailLevel), or the project
 *  type for commercial work ("Playable Ad"). */
export const kindLabel = (project: Project): string =>
  isCommercial(project) ? project.type : project.detailLevel === 'case-study' ? 'Case Study' : 'Demo';

/** Kind of a project, for its tag colour (cards, sheet / page eyebrows): Case Study (accent),
 *  Demo (teal, --demo), Playable Ad (amber, --playable), Mobile Game (violet, --mobile-game).
 *  Commercial projects take theirs from `type`; a new commercial type needs its own kind and colour. */
export type Kind = 'case-study' | 'demo' | 'playable' | 'mobile-game';
const COMMERCIAL_KINDS: Record<string, Kind> = { 'Playable Ad': 'playable', 'Mobile Game': 'mobile-game' };
export const kindOf = (project: Project): Kind => {
  if (!isCommercial(project)) return project.detailLevel === 'case-study' ? 'case-study' : 'demo';
  const kind = COMMERCIAL_KINDS[project.type];
  if (!kind) throw new Error(`${project.slug}: no kind (tag colour) for type "${project.type}"`);
  return kind;
};

/** Word for "N of M" and prev / next labels: the kind, or "Project" for commercial work. */
export const positionWord = (project: Project): string => (isCommercial(project) ? 'Project' : kindLabel(project));

/** Line icon for a platform value. */
export const platformIcon = (platform: string): 'monitor' | 'phone' | 'globe' | 'play-rect' => {
  if (/ad network/i.test(platform)) return 'play-rect';
  if (/ios|android/i.test(platform)) return 'phone';
  if (/web/i.test(platform)) return 'globe';
  return 'monitor';
};

/** Index (1-based) and count of a project in a list, e.g. "Case Study 3 of 6". */
export const positionIn = (list: Project[], project: Project): { index: number; total: number } => ({
  index: list.findIndex((other) => other.slug === project.slug) + 1,
  total: list.length,
});

/** 45 → "0:45", 100.4 → "1:40" */
export const formatDuration = (seconds: number): string => {
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};

/** External links in display order; only the ones a project has. */
type LinkKey = keyof CommercialProject['links'];

const LINK_LABELS: [LinkKey, string][] = [
  ['github', 'GitHub'],
  ['liveDemo', 'Live demo'],
  ['appStore', 'App Store'],
  ['googlePlay', 'Google Play'],
  ['website', 'Website'],
  ['youtube', 'YouTube'],
];

export type ProjectLink = {
  key: LinkKey;
  label: string;
  href: string;
  /** Short location under the name: the repo path on GitHub, otherwise the host. */
  detail: string;
};

const linkDetail = (key: LinkKey, href: string): string => {
  try {
    const url = new URL(href);
    return key === 'github' ? url.pathname.replace(/^\/+|\/+$/g, '') : url.host;
  } catch {
    return href;
  }
};

/** TechIcon name for a project link. */
export const linkIcon = (key: ProjectLink['key']): string =>
  ({ github: 'GitHub', liveDemo: 'Website', appStore: 'App Store', googlePlay: 'Google Play', website: 'Website', youtube: 'YouTube' })[key];

/** TechIcon name for any external URL, from its host (credits, Resume links). */
export const hrefIcon = (href: string): string => {
  const host = (() => {
    try {
      return new URL(href).host;
    } catch {
      return '';
    }
  })();
  if (/(^|\.)youtube\.com$|(^|\.)youtu\.be$/.test(host)) return 'YouTube';
  if (/(^|\.)github\.com$/.test(host)) return 'GitHub';
  if (/apps\.apple\.com$/.test(host)) return 'App Store';
  if (/play\.google\.com$/.test(host)) return 'Google Play';
  if (/(^|\.)jettelly\.com$/.test(host)) return 'Jettelly';
  return 'Website';
};

export const projectLinks = (project: Project): ProjectLink[] =>
  LINK_LABELS.flatMap(([key, label]) => {
    const href = (project.links as CommercialProject['links'])[key];
    return href ? [{ key, label, href, detail: linkDetail(key, href) }] : [];
  });

export type Orientation = 'portrait' | 'landscape';

/** One playable video with its URLs resolved. */
export type PlayerVersion = Omit<MediaVideo, 'src' | 'poster'> & { url: string; posterUrl: string };

/** A playlist item. Personal projects: one video (`versions` empty). Commercial projects: the same
 *  playthrough in portrait and / or landscape; the player's orientation switch picks the version. */
export type PlayerItem = {
  label: string;
  /** The version rendered on the server (landscape when there is one). */
  initial: PlayerVersion;
  versions: Partial<Record<Orientation, PlayerVersion>>;
};

export type PlayerList = { key: 'highlights' | 'full'; label: string; items: PlayerItem[] };

const version = (project: Project, video: MediaVideo | ProjectClip): PlayerVersion => {
  const { src, poster, width, height, duration, hasAudio } = video;
  return { url: mediaUrl(project, src), posterUrl: mediaUrl(project, poster), width, height, duration, hasAudio };
};

const orientedItem = (project: Project, item: OrientedVideo): PlayerItem => {
  const versions: PlayerItem['versions'] = {};
  if (item.portrait) versions.portrait = version(project, item.portrait);
  if (item.landscape) versions.landscape = version(project, item.landscape);
  const initial = versions.landscape ?? versions.portrait;
  if (!initial) throw new Error(`${project.slug}: "${item.label}" has no video`);
  return { label: item.label, initial, versions };
};

/** The player's lists (Highlights, Full), only the non-empty ones. */
export const playerLists = (project: Project): PlayerList[] => {
  const items = (list: (ProjectClip | OrientedVideo)[]): PlayerItem[] =>
    isCommercial(project)
      ? (list as OrientedVideo[]).map((item) => orientedItem(project, item))
      : (list as ProjectClip[]).map((clip) => ({ label: clip.label, initial: version(project, clip), versions: {} }));
  return [
    { key: 'highlights' as const, label: 'Highlights', items: items(project.media.clips) },
    { key: 'full' as const, label: 'Full', items: items(project.media.full) },
  ].filter((list) => list.items.length > 0);
};

/** Commercial players get the Portrait / Landscape switch, when the project has videos in both
 *  orientations. One recorded in portrait only (Cassette LLC) has no switch: its player works like a
 *  personal project's (one version per item). */
export const hasOrientations = (project: Project): boolean => {
  if (!isCommercial(project)) return false;
  const items = [...project.media.clips, ...project.media.full];
  return items.some((item) => item.landscape) && items.some((item) => item.portrait);
};

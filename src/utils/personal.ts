import { armathMediaBase, armathProjects, type CommercialProject, type MediaVideo, type OrientedVideo } from '../data/armath';
import { armnomadsMediaBase, armnomadsProjects } from '../data/armnomads';
import { cassetteMediaBase, cassetteProjects } from '../data/cassette';
import { personalMediaBase, personalProjectsList, type Project as PersonalProject, type ProjectClip } from '../data/personal';
import { playrixMediaBase, playrixProjects } from '../data/playrix';
import { companies } from '../data/site';
import { withBase } from './paths';

/** Any project the site renders: a personal one or a commercial one (Playrix, ArmNomads Games,
 *  Cassette LLC, Armath AI).
 *  Commercial projects have their own media shape (every video in portrait and / or landscape). */
export type Project = PersonalProject | CommercialProject;

/** A commercial project (made at a company: Playrix, ArmNomads Games, Cassette LLC, Armath AI) — it has
 *  a `company`. */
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
 *  (newest first within a company): Playrix, ArmNomads Games, Cassette LLC, then Armath AI (the
 *  accordion's company order). */
export const commercialVisible: CommercialProject[] = [
  ...playrixProjects,
  ...armnomadsProjects,
  ...cassetteProjects,
  ...armathProjects,
].filter((project) => project.canShow !== 'no');

/** Media repo base URL of each company (GitHub Pages of davit-badalyan/portfolio-media-<company id>). */
const companyMediaBase: Record<string, string> = {
  Playrix: playrixMediaBase,
  'ArmNomads Games': armnomadsMediaBase,
  'Armath AI': armathMediaBase,
  'Cassette LLC': cassetteMediaBase,
};

/** Card frame ratio for a company's projects: their most common cover shape (Armath AI: 1280×590,
 *  Cassette LLC: 540×1128, ArmNomads Games: 540×720), so a cover of a slightly different shape (Candy Crush Soda, 1280×640)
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

/** Media repo of a project (GitHub Pages of davit-badalyan/portfolio-media-<personal|playrix|cassette-llc|armath-ai>). */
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

/** Games line under a project's title, for a playable made for several games (Playrix):
 *  "(Gardenscapes, Homescapes, Township)", "(Fishdom)". Undefined for projects without `games`
 *  (ArmNomads Games, Armath AI, Cassette LLC, personal). Breadcrumbs, the page title, prev / next and the CV use the
 *  plain title only. */
export const gamesLine = (project: Project): string | undefined =>
  isCommercial(project) && project.games?.length ? `(${project.games.join(', ')})` : undefined;

/** Value of the details card's Game row: every game a playable was made for ("Gardenscapes,
 *  Homescapes, Township", from `games`), or the one `game` (ArmNomads Games, Armath AI,
 *  Cassette LLC). */
export const gameNames = (project: CommercialProject): string => project.games?.join(', ') ?? project.game ?? '';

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

/** Tags of a project (cards, sheet / page eyebrows), each with its own colour:
 *  · "Case Study" (accent), only for a personal project with detailLevel "case-study";
 *  · then its kind, from `type`: Application (rose, --application), Playable Ad (amber, --playable),
 *    Mobile Game (violet, --mobile-game), HTML5 Game (green, --html5-game) or Demo (teal, --demo).
 *  So a personal card has one or two tags ("Case Study" + "Playable Ad", or just "Demo"), a commercial
 *  card one ("Playable Ad"). Layout (own page or the sheet) still follows detailLevel only. A new
 *  `type` value needs its own kind and colour. */
export type Kind = 'case-study' | 'application' | 'playable' | 'mobile-game' | 'html5-game' | 'demo';
const TYPE_KINDS: Record<string, Kind> = {
  Application: 'application',
  'Playable Ad': 'playable',
  'Mobile Game': 'mobile-game',
  'HTML5 Game': 'html5-game',
  Demo: 'demo',
};
const KIND_LABELS: Record<Kind, string> = {
  'case-study': 'Case Study',
  application: 'Application',
  playable: 'Playable Ad',
  'mobile-game': 'Mobile Game',
  'html5-game': 'HTML5 Game',
  demo: 'Demo',
};

/** The project's tags, in display order: ['case-study', 'playable'], ['demo'], … */
export const kindOf = (project: Project): Kind[] => {
  const kind = TYPE_KINDS[project.type];
  if (!kind) throw new Error(`${project.slug}: no kind (tag colour) for type "${project.type}"`);
  const isCaseStudy = !isCommercial(project) && project.detailLevel === 'case-study';
  return isCaseStudy ? ['case-study', kind] : [kind];
};

/** UI name of a tag ("Case Study", "Playable Ad"); with a project, all its tags: "Case Study · Playable Ad". */
export function kindLabel(kind: Kind): string;
export function kindLabel(project: Project): string;
export function kindLabel(value: Kind | Project): string {
  return typeof value === 'string' ? KIND_LABELS[value] : kindOf(value).map((kind) => KIND_LABELS[kind]).join(' · ');
}

/** Word for "N of M" and prev / next labels on project pages: "Case Study" for case studies, else
 *  "Project" (the other personal projects mix Demos and a Mobile Game; commercial projects). */
export const positionWord = (project: Project): string =>
  !isCommercial(project) && project.detailLevel === 'case-study' ? 'Case Study' : 'Project';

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
  const total = Math.floor(seconds);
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

// linkIcon maps from a project link's key; hrefIcon maps from any URL's host.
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
  if (/(^|\.)artstation\.com$/.test(host)) return 'ArtStation';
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

/** Name of the second video list (tab and playlist aria-label): "Gameplay" for games and playables
 *  (type Playable Ad, Mobile Game or HTML5 Game: commercial projects and the personal ones of those types),
 *  "Walkthrough" for Application and Demo (shaders, math apps, tools, level design). Internally the list
 *  is always `full`. */
const GAME_TYPES = new Set(['Playable Ad', 'Mobile Game', 'HTML5 Game']);
export const secondTabLabel = (project: Project): 'Gameplay' | 'Walkthrough' =>
  GAME_TYPES.has(project.type) ? 'Gameplay' : 'Walkthrough';

/** The player's lists (Highlights, Gameplay / Walkthrough), only the non-empty ones. */
export const playerLists = (project: Project): PlayerList[] => {
  const items = (list: (ProjectClip | OrientedVideo)[]): PlayerItem[] =>
    isCommercial(project)
      ? (list as OrientedVideo[]).map((item) => orientedItem(project, item))
      : (list as ProjectClip[]).map((clip) => ({ label: clip.label, initial: version(project, clip), versions: {} }));
  return [
    { key: 'highlights' as const, label: 'Highlights', items: items(project.media.clips) },
    { key: 'full' as const, label: secondTabLabel(project), items: items(project.media.full) },
  ].filter((list) => list.items.length > 0);
};

/** Commercial players get the Portrait / Landscape switch, when the project has videos in both
 *  orientations. One recorded in portrait only (Playrix, ArmNomads Games, Cassette LLC) has no switch: its player works like a
 *  personal project's (one version per item). */
export const hasOrientations = (project: Project): boolean => {
  if (!isCommercial(project)) return false;
  const items = [...project.media.clips, ...project.media.full];
  return items.some((item) => item.landscape) && items.some((item) => item.portrait);
};

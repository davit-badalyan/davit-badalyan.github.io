// Featured projects: the filmstrip in the home page hero (FeaturedProjects.astro). Each entry is a
// project plus the cover and loop the hero plays. A project that has a portrait version is shown in
// portrait, and one that only has landscape (Dune!, Shaders In Computer Graphics) in landscape. The
// Armath AI playable ads have a landscape card, so each has its own portrait hero cut (featured-cover.jpg
// / featured-loop.mp4 in its media folder); every other project reuses its card's cover and loop. Every
// video in the strip has the same height and its own width. Order = strip order; add a project by
// adding an entry.
import { armathProjects, type CommercialProject } from './armath';
import { armnomadsProjects } from './armnomads';
import { playrixProjects } from './playrix';
import { personalProjectsList, type Project as PersonalProject, type ProjectMediaFile } from './personal';

export type FeaturedProject = {
  project: PersonalProject | CommercialProject;
  /** Poster, shown first and instead of the loop with reduced motion. File in the project's media folder. */
  cover: ProjectMediaFile;
  /** Muted loop (same shape as the cover). */
  loop: ProjectMediaFile & { duration: number };
};

const bySlug = <T extends { slug: string }>(list: T[], slug: string): T => {
  const project = list.find((item) => item.slug === slug);
  if (!project) throw new Error(`Featured project not found: ${slug}`);
  return project;
};

/** An Armath AI playable with its portrait hero cut (5.0s; 540×1172 unless given). */
const armath = (slug: string, width = 540, height = 1172): FeaturedProject => ({
  project: bySlug(armathProjects, slug),
  cover: { src: 'featured-cover.jpg', width, height },
  loop: { src: 'featured-loop.mp4', width, height, duration: 5 },
});

/** Any project with its card's own cover and loop. */
const card = (project: PersonalProject | CommercialProject): FeaturedProject => ({
  project,
  cover: project.media.cover,
  loop: project.media.loop,
});
const personal = (slug: string) => card(bySlug(personalProjectsList, slug));
const playrix = (slug: string) => card(bySlug(playrixProjects, slug));
const armnomads = (slug: string) => card(bySlug(armnomadsProjects, slug));
const armathCard = (slug: string) => card(bySlug(armathProjects, slug));

export const featuredProjects: FeaturedProject[] = [
  playrix('aquarium-island'), // 540×1170 (Fishdom)
  playrix('eggs-to-cafe'), // 540×1170 (Township)
  playrix('flower-shop'), // 540×1170 (Gardenscapes, Homescapes)
  personal('you-know-associations-playable-ad'), // 720×1346
  personal('draw-io-core-units'), // 720×1024 (Voodoo test assignment)
  personal('mob-control-playable-ad'), // 720×1222
  personal('shaders-in-computer-graphics'), // master's thesis, landscape 1280×712
  armnomads('my-cozy-park'), // 540×720 (3:4, tablet)
  armnomads('bumper-brawl'), // 540×720 (3:4, tablet)
  personal('mathematics-in-game-development'), // bachelor's diploma, 720×1556
  armathCard('dune'), // landscape only, 1280×590
  armath('gardenscapes-frozen-house-playable-ad'),
  armath('candy-crush-saga-love-letter-playable-ad'),
  armath('gardenscapes-river-trip-playable-ad'),
  armath('candy-crush-soda-saga-candy-drop-playable-ad', 540, 1080),
  armath('gardenscapes-treehouse-playable-ad'),
  armath('candy-crush-saga-egg-hunt-playable-ad'),
  armath('gardenscapes-winter-cabin-playable-ad'),
  armath('candy-crush-soda-saga-escape-playable-ad', 540, 1080),
  armath('snake-io-playable-ad'),
  armath('solitaire-playable-ad'),
  armath('bingo-journey-playable-ad'),
  armath('the-goldbergs-playable-ad'),
  armath('double-win-slots-playable-ad'),
];

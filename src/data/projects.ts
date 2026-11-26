// Featured projects: the filmstrip in the home page hero (FeaturedProjects.astro). Each entry is a
// project plus the cover and loop the hero plays: Candy Crush Saga, Gardenscapes and Candy Crush Soda
// Saga (Armath AI) have their own portrait hero cut (featured-cover.jpg / featured-loop.mp4 in their
// media folder); every other project reuses its card's cover and loop. Portrait and landscape both
// work: every video in the strip has the same height and its own width. Order = strip order; add a
// project by adding an entry (ArmNomads Games projects later, once they're on the site).
import { armathProjects, type CommercialProject } from './armath';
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

export const featuredProjects: FeaturedProject[] = [
  armath('candy-crush-saga-playable-ad'), // hero cut, 540×1172
  playrix('aquarium-island'), // 540×1170
  personal('mob-control-playable-ad'), // 720×1222
  armath('gardenscapes-playable-ad'), // hero cut, 540×1172
  personal('you-know-associations-playable-ad'), // 720×1346
  playrix('eggs-to-cafe'), // 540×1170
  armath('candy-crush-soda-saga-playable-ad', 540, 1080), // hero cut, 540×1080
  playrix('flower-shop'), // 540×1170 (Gardenscapes, Homescapes)
  personal('shaders-in-computer-graphics'), // master's thesis, landscape 1280×712
  personal('mathematics-in-game-development'), // bachelor's diploma, 720×1556
];

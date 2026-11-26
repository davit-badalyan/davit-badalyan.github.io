// "Related" projects of a Resume entry (Work Experience / Education), shared by the About page and
// the CV generator (scripts/cv/build-cv.mjs imports this file with plain Node, so it only imports
// data modules, with explicit .ts extensions):
//   · personal projects whose `related` entries point at the Resume entry (#<id>), e.g. the thesis
//     → Triada Studio and NPUA Master's, a test assignment → ArmNomads → shown as "Related" links;
//   · a company whose own projects are on the Work page (Cassette LLC, Armath AI) → its accordion, /#<id> →
//     shown as a "Projects ↗" link next to the entry's Website / LinkedIn links, so commercial
//     work stays apart from the other related projects.

import { armathProjects } from './armath.ts';
import { cassetteProjects } from './cassette.ts';
import { personalProjectsList } from './personal.ts';
import { companies } from './site.ts';

export type RelatedLink =
  | { kind: 'project'; slug: string; title: string }
  | { kind: 'company'; id: string; name: string };

export function relatedFor(entryId: string | undefined): RelatedLink[] {
  if (!entryId) return [];
  const projects: RelatedLink[] = personalProjectsList
    .filter((project) => project.canShow !== 'no' && project.related?.some((entry) => entry.href.endsWith(`#${entryId}`)))
    .map((project) => ({ kind: 'project', slug: project.slug, title: project.title }));
  const company = companies.find((candidate) => candidate.id === entryId);
  const hasProjects = company ? [...cassetteProjects, ...armathProjects].some((project) => project.company === company.name && project.canShow !== 'no') : false;
  return company && hasProjects ? [...projects, { kind: 'company', id: company.id, name: company.name }] : projects;
}

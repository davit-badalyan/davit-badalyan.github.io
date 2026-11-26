// "Related" projects of a Resume entry (Work Experience / Education), shared by the About page and
// the CV generator (scripts/cv/template.mjs imports this file with plain Node, so it only imports
// data modules, with explicit .ts extensions):
//   · personal projects whose `related` entries point at the Resume entry (#<id>), e.g. the thesis
//     → Triada Studio and NPUA Master's, a test assignment → ArmNomads → shown as "Related" links;
//   · a company on the Work page (every entry of `companies`: Playrix, ArmNomads Games, Cassette LLC,
//     Armath AI) → its accordion, /#<id> → shown as a "Projects ↗" link next to the entry's
//     Website / LinkedIn links, so commercial work stays apart from the other related projects.
//     Every company has its accordion (anchor) on Work even before its projects are added.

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
  return company ? [...projects, { kind: 'company', id: company.id, name: company.name }] : projects;
}

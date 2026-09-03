import { projects } from "@/content/projects";
import type { Project } from "@/types/projects";
import { ProjectCard } from "@/features/projects/components/project-card";
import { LinkUnderline } from "@/features/common/components/link-underline";

/**
 * The centrepiece. Four projects placed off the grid's centre line — nothing
 * here sits in a row of equal columns.
 */
/**
 * The four shown here are named by slug, so reordering or renaming a project in
 * `content/projects.ts` cannot silently change what the home page features.
 * Anything missing is topped up from the front of the list.
 */
const FEATURED = [
  "surry-hills-apartment",
  "newtown-cafe",
  "marrickville-flat",
  "chatswood-clinic",
];

function featured(): Project[] {
  const picked = FEATURED.map((slug) =>
    projects.find((p) => p.slug === slug),
  ).filter((p): p is Project => Boolean(p));

  for (const project of projects) {
    if (picked.length >= 4) break;
    if (!picked.includes(project)) picked.push(project);
  }
  return picked.slice(0, 4);
}

export function SelectedProjects() {
  const [first, second, third, fourth] = featured();

  return (
    <div className="pt-12 md:pt-16">
      <div className="sheet sheet-grid gap-y-20 md:gap-y-28">
        <ProjectCard
          project={first}
          aspect="landscape"
          wipeFrom="left"
          className="col-span-12 md:col-span-7"
          sizes="(max-width: 768px) 92vw, 56vw"
        />

        <ProjectCard
          project={second}
          aspect="portrait"
          wipeFrom="right"
          className="col-span-12 sm:col-span-8 md:col-span-4 md:col-start-9 md:mt-32"
          sizes="(max-width: 768px) 92vw, 32vw"
        />

        <ProjectCard
          project={third}
          aspect="portrait"
          wipeFrom="left"
          className="col-span-12 sm:col-span-8 sm:col-start-5 md:col-span-4 md:col-start-2"
          sizes="(max-width: 768px) 92vw, 32vw"
        />

        <ProjectCard
          project={fourth}
          aspect="landscape"
          wipeFrom="right"
          className="col-span-12 md:col-span-6 md:col-start-7 md:-mt-24"
          sizes="(max-width: 768px) 92vw, 48vw"
        />
      </div>

      <div className="sheet mt-20">
        <LinkUnderline href="/projects">
          See all {projects.length} projects
        </LinkUnderline>
      </div>
    </div>
  );
}

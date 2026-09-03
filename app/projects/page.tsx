import type { Metadata } from "next";
import { projects, typologies } from "@/content/projects";
import type { Typology } from "@/types/projects";
import { ProjectGrid } from "@/features/projects/components/project-grid";
import { MaskedLines } from "@/features/common/components/reveal";
import { DimensionLine } from "@/features/common/components/dimension-line";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Every project BKJ Solutions has handed over across Sydney and regional NSW — apartments, houses, clinics, cafés, offices, showrooms and renovations.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage(props: PageProps<"/projects">) {
  const params = await props.searchParams;
  const requested = Array.isArray(params.typology)
    ? params.typology[0]
    : params.typology;
  const initialFilter =
    requested && (typologies as string[]).includes(requested)
      ? (requested as Typology)
      : "All";

  // Stated from the records, so it stays true as projects are added.
  const years = projects.map((project) => project.year);
  const first = Math.min(...years);
  const last = Math.max(...years);
  const span = first === last ? String(first) : `${first}—${last}`;

  return (
    <div className="bg-ink">
      <div className="sheet pt-36 md:pt-44">
        <p className="type-mono-xs text-on-ink-muted">
          {projects.length} projects · {span}
        </p>
        <MaskedLines
          as="h1"
          className="type-display mt-8 max-w-[16ch] text-d2 text-on-ink"
          lines={["Everything we have", "handed over."]}
        />
        <p className="mt-8 max-w-[52ch] text-on-ink-muted">
          Photographed after handover, not styled for a shoot. The area under
          each project is the built-up area we actually worked to.
        </p>
        <div className="mt-14">
          <DimensionLine label="Index" decorative />
        </div>
      </div>

      <ProjectGrid projects={projects} initialFilter={initialFilter} />
    </div>
  );
}

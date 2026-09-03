import type { Project } from "@/types/projects";
import { formatArea } from "@/lib/utils/common/format";

/** The project's schedule, set out the way a drawing sheet sets out a spec. */
export function ScheduleTable({ project }: { project: Project }) {
  const rows: { term: string; value: string }[] = [
    { term: "Sheet", value: project.code },
    { term: "Client type", value: project.rating.clientRole ?? project.typology },
    { term: "Location", value: `${project.city}, ${project.typology}` },
    { term: "Internal area", value: `${formatArea(project.areaSqm)} m²` },
    { term: "Duration", value: `${project.durationWeeks} weeks on site` },
    { term: "Handed over", value: String(project.year) },
    { term: "Services provided", value: project.scope.join(" · ") },
  ];

  return (
    <dl className="border-t border-hairline-ink">
      {rows.map((row) => (
        <div
          key={row.term}
          className="grid grid-cols-12 gap-x-(--gutter) border-b border-hairline-ink py-4"
        >
          <dt className="type-mono-xs col-span-12 text-on-ink-muted sm:col-span-4">
            {row.term}
          </dt>
          <dd className="type-mono-xs col-span-12 mt-1 text-on-ink sm:col-span-8 sm:mt-0">
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

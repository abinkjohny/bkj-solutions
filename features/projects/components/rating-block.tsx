import type { Project } from "@/types/projects";
import { DimensionLine } from "@/features/common/components/dimension-line";
import { RatingMeters } from "./rating-meters";
import { formatScore } from "@/lib/utils/common/format";

/**
 * The client's own scoring. Where a project has no testimonial the scores stand
 * on their own — nothing is written in to fill the gap.
 */
export function RatingBlock({ project }: { project: Project }) {
  const { rating } = project;

  return (
    <div className="sheet sheet-grid gap-y-14 py-(--section-y)">
      <div className="col-span-12 md:col-span-5">
        <p className="type-mono-xs text-on-ink-muted">Rated by the client</p>
        <p className="mt-6 flex items-baseline gap-4">
          <span className="type-display text-d2 tabular-nums text-on-ink">
            {formatScore(rating.overall)}
          </span>
          <span className="type-mono-xs text-on-ink-muted">out of 5</span>
        </p>
        <div className="mt-6 max-w-md">
          <DimensionLine
            variant="meter"
            name="Overall"
            value={rating.overall}
            units={5}
          />
        </div>
        <RatingMeters
          className="mt-12 max-w-md"
          design={rating.design}
          execution={rating.execution}
          timeliness={rating.timeliness}
        />
      </div>

      <div className="col-span-12 md:col-span-6 md:col-start-7">
        {rating.quote ? (
          <figure>
            <blockquote>
              <p className="type-display text-d3 text-on-ink">
                “{rating.quote}”
              </p>
            </blockquote>
            <figcaption className="type-mono-xs mt-8 text-on-ink-muted">
              {rating.client}
              {rating.clientRole ? ` · ${rating.clientRole}` : ""} ·{" "}
              {project.city} · {project.year}
            </figcaption>
          </figure>
        ) : (
          <p className="type-mono-xs text-on-ink-muted">
            {rating.client}
            {rating.clientRole ? ` · ${rating.clientRole}` : ""} scored the
            project but did not give us a written testimonial.
          </p>
        )}
      </div>
    </div>
  );
}

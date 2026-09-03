import { aggregate, projects } from "@/content/projects";
import { RatingMeters } from "@/features/projects/components/rating-meters";
import { formatScore } from "@/lib/utils/common/format";

/**
 * Two quotes, at length. Not six, and not a carousel — the point is that a
 * client said something specific enough to be worth reading.
 */
const QUOTED = ["paddington-terrace", "bowral-house"];

export function Ratings() {
  const quotes = QUOTED.map((slug) => projects.find((p) => p.slug === slug)!).filter(
    (p) => p.rating.quote,
  );

  return (
    <div className="sheet sheet-grid gap-y-16 pt-12 md:pt-16">
      <div className="col-span-12 md:col-span-5 lg:col-span-4">
        <p className="flex items-baseline gap-4">
          <span className="type-display text-d1 tabular-nums text-on-ink">
            {formatScore(aggregate.overall)}
          </span>
          <span className="type-mono-xs text-on-ink-muted">
            out of 5 · {aggregate.count} projects
          </span>
        </p>
        <p className="mt-6 max-w-[38ch] text-on-ink-muted">
          Every client is asked the same three questions at handover and again
          six months later. These are the averages, including the jobs that ran
          late.
        </p>
        <RatingMeters
          className="mt-12"
          design={aggregate.design}
          execution={aggregate.execution}
          timeliness={aggregate.timeliness}
        />
      </div>

      <div className="col-span-12 md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8">
        <ul className="space-y-16">
          {quotes.map((project) => (
            <li key={project.slug}>
              <figure>
                <blockquote>
                  <p className="type-display text-d4 text-on-ink">
                    “{project.rating.quote}”
                  </p>
                </blockquote>
                <figcaption className="type-mono-xs mt-6 text-on-ink-muted">
                  {project.rating.client}
                  {project.rating.clientRole ? ` · ${project.rating.clientRole}` : ""}
                  {" · "}
                  {project.name} · {project.city} · {project.year}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

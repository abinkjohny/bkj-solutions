import { DimensionLine } from "@/features/common/components/dimension-line";
import { formatScore } from "@/lib/utils/common/format";
import { cn } from "@/lib/utils/common/cn";

/**
 * The three sub-scores, each drawn as a five-unit dimension meter rather than
 * as five stars.
 */
export function RatingMeters({
  design,
  execution,
  timeliness,
  className,
  tone = "ink",
}: {
  design: number;
  execution: number;
  timeliness: number;
  className?: string;
  tone?: "ink" | "plaster";
}) {
  const rows = [
    { name: "Design", value: design },
    { name: "Execution quality", value: execution },
    { name: "On-time handover", value: timeliness },
  ];

  return (
    <dl className={cn("space-y-7", className)}>
      {rows.map((row) => (
        <div key={row.name}>
          <div className="flex items-baseline justify-between gap-4">
            <dt
              className={cn(
                "type-mono-xs",
                tone === "plaster" ? "text-on-plaster-muted" : "text-on-ink-muted",
              )}
            >
              {row.name}
            </dt>
            <dd className="type-mono-xs tabular-nums text-brass-ink">
              {formatScore(row.value)}
            </dd>
          </div>
          <div className="mt-3">
            <DimensionLine
              variant="meter"
              name={row.name}
              value={row.value}
              units={5}
            />
          </div>
        </div>
      ))}
    </dl>
  );
}

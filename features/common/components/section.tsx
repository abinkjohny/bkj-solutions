import type { ReactNode } from "react";
import { cn } from "@/lib/utils/common/cn";
import { pad2 } from "@/lib/utils/common/format";
import { DimensionLine } from "./dimension-line";

/**
 * A sheet section. The divider above it is a dimension line carrying the
 * section index, exactly as a drawing sheet numbers its own contents.
 */
export function Section({
  id,
  label,
  index,
  total,
  children,
  tone = "ink",
  className,
  divider = true,
  hideLabel = false,
}: {
  id: string;
  label: string;
  index: number;
  total: number;
  children: ReactNode;
  tone?: "ink" | "plaster";
  className?: string;
  divider?: boolean;
  /** The position statement carries no visible heading, only its index. */
  hideLabel?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-label`}
      className={cn(
        "relative",
        tone === "plaster" ? "bg-plaster text-on-plaster" : "bg-ink text-on-ink",
        className,
      )}
    >
      {divider ? (
        <div className="sheet pt-(--section-y)">
          <div className="flex items-center gap-5 sm:gap-8">
            <h2
              id={`${id}-label`}
              className={cn(
                hideLabel
                  ? "sr-only"
                  : cn(
                      "type-mono-xs shrink-0",
                      tone === "plaster"
                        ? "text-on-plaster-muted"
                        : "text-on-ink-muted",
                    ),
              )}
            >
              {label}
            </h2>
            <DimensionLine
              className="min-w-0 flex-1"
              label={`${pad2(index)} / ${pad2(total)}`}
              tone={tone}
              decorative
            />
          </div>
        </div>
      ) : null}
      {children}
    </section>
  );
}

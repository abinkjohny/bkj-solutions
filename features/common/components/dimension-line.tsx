"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils/common/cn";

const EASE = [0.16, 1, 0.3, 1] as const;

type Common = {
  /** Sits in a gap in the middle of the rule, like a measurement on a drawing. */
  label?: string;
  className?: string;
  /** Meters are read by assistive tech; decorative rules are not. */
  decorative?: boolean;
  /** Which ground the label sits on, so brass type stays above 4.5:1. */
  tone?: "ink" | "plaster";
};

type RuleProps = Common & {
  variant?: "rule";
  orientation?: "horizontal" | "vertical";
};

type MeterProps = Common & {
  variant: "meter";
  orientation?: "horizontal";
  /** Score out of `units`. */
  value: number;
  units?: number;
  /** Announced to screen readers, e.g. "Design". */
  name: string;
};

export type DimensionLineProps = RuleProps | MeterProps;

/**
 * The dimension line.
 *
 * A hairline brass rule with a perpendicular tick at each end and a mono
 * numeral sitting in a gap in the middle — a measurement lifted off a drawing.
 * It is the section divider, the area marker under a project card, the hero's
 * scroll cue and the rating meter, and it is only built here.
 *
 * On entering the viewport the rule draws itself from both ticks inwards.
 */
export function DimensionLine(props: DimensionLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduced = useReducedMotion();
  const drawn = reduced ? true : inView;

  if (props.variant === "meter") {
    return <Meter {...props} innerRef={ref} drawn={drawn} />;
  }

  const {
    label,
    className,
    orientation = "horizontal",
    decorative,
    tone = "ink",
  } = props;
  const vertical = orientation === "vertical";

  return (
    <div
      ref={ref}
      className={cn(
        "flex items-center",
        vertical ? "h-full flex-col" : "w-full flex-row",
        className,
      )}
      aria-hidden={decorative || !label ? true : undefined}
    >
      <Tick vertical={vertical} />
      <Segment vertical={vertical} from="start" drawn={drawn} />
      {label ? (
        <span
          className={cn(
            "type-mono-xs shrink-0",
            tone === "plaster" ? "text-brass-plaster" : "text-brass-ink",
            vertical ? "py-3 [writing-mode:vertical-rl]" : "px-3",
          )}
        >
          {label}
        </span>
      ) : (
        <span className={vertical ? "py-1.5" : "px-1.5"} />
      )}
      <Segment vertical={vertical} from="end" drawn={drawn} />
      <Tick vertical={vertical} />
    </div>
  );
}

/** The short perpendicular stroke that closes each end of the rule. */
function Tick({ vertical }: { vertical: boolean }) {
  return (
    <span
      className={cn("block shrink-0 bg-brass", vertical ? "h-px w-2" : "h-2 w-px")}
    />
  );
}

/**
 * Half of the rule. `from="start"` grows away from the opening tick and
 * `from="end"` away from the closing one, so the two halves meet at the label.
 */
function Segment({
  vertical,
  from,
  drawn,
}: {
  vertical: boolean;
  from: "start" | "end";
  drawn: boolean;
}) {
  const axis = vertical ? "scaleY" : "scaleX";
  const origin = vertical
    ? from === "start"
      ? "top"
      : "bottom"
    : from === "start"
      ? "left"
      : "right";

  return (
    <span
      className={cn(
        "relative block flex-1 bg-brass/20",
        vertical ? "w-px" : "h-px",
      )}
    >
      <motion.span
        className="absolute inset-0 block bg-brass"
        style={{ transformOrigin: origin }}
        initial={{ [axis]: 0 }}
        animate={{ [axis]: drawn ? 1 : 0 }}
        transition={{ duration: 0.7, ease: EASE }}
      />
    </span>
  );
}

/**
 * The same rule, subdivided — a five-unit scale read as a measurement rather
 * than as five stars.
 */
function Meter({
  value,
  units = 5,
  name,
  label,
  className,
  tone = "ink",
  innerRef,
  drawn,
}: MeterProps & { innerRef: React.Ref<HTMLDivElement>; drawn: boolean }) {
  return (
    <div
      ref={innerRef}
      className={cn("flex w-full items-center gap-3", className)}
      role="img"
      aria-label={`${name}: ${value.toFixed(1)} out of ${units}`}
    >
      <div className="flex flex-1 items-center gap-1" aria-hidden="true">
        <Tick vertical={false} />
        {Array.from({ length: units }, (_, i) => {
          const fill = Math.min(Math.max(value - i, 0), 1);
          return (
            <span key={i} className="relative block h-px flex-1 bg-brass/20">
              <motion.span
                className="absolute inset-y-0 left-0 block bg-brass"
                style={{ transformOrigin: "left" }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: drawn ? fill : 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.04 }}
              />
            </span>
          );
        })}
        <Tick vertical={false} />
      </div>
      {label ? (
        <span
          className={cn(
            "type-mono-xs shrink-0 tabular-nums",
            tone === "plaster" ? "text-brass-plaster" : "text-brass-ink",
          )}
        >
          {label}
        </span>
      ) : null}
    </div>
  );
}

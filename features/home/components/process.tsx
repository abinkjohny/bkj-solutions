"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { FloorPlanFragment } from "@/components/illustrations";
import { pad2 } from "@/lib/utils/common/format";
import { cn } from "@/lib/utils/common/cn";

const EASE = [0.16, 1, 0.3, 1] as const;

const STAGES = [
  {
    title: "Measure",
    body: "We come to the site with a tape and a laser and draw what is actually there, not what the builder's plan says is there. You get a measured drawing of every room before anyone talks about money.",
  },
  {
    title: "Design and estimate",
    body: "Layouts, elevations and material samples you can hold, then a bill of quantities priced line by line. The BOQ is fixed — if we missed something in it, that is our cost and not yours.",
  },
  {
    title: "Approve",
    body: "Nothing is ordered until you have signed the drawing set and the BOQ. Anything you change after that is priced and dated in writing before a single hour is spent on it.",
  },
  {
    title: "Build",
    body: "Our own site engineer runs the job and the joinery is built off site in Alexandria. You get dated site photographs every Friday, in the weeks that went well and the weeks that did not.",
  },
  {
    title: "Snag and hand over",
    body: "We walk the finished job with you and write down every defect on one list. Nothing is called complete until you have signed that list off.",
  },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduced = useReducedMotion();
  const drawn = reduced ? true : inView;

  return (
    <div className="relative overflow-hidden pt-12 md:pt-16">
      <FloorPlanFragment className="pointer-events-none absolute -bottom-6 left-[6%] w-[300px] text-brass-ink opacity-[0.16]" />

      <div className="sheet relative" ref={ref}>
        {/* the line the whole section hangs from */}
        <div className="relative hidden h-px bg-brass/20 lg:block" aria-hidden="true">
          <motion.div
            className="absolute inset-0 origin-left bg-brass"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: drawn ? 1 : 0 }}
            transition={{ duration: 1.1, ease: EASE }}
          />
          <span className="absolute top-0 right-0 block h-2 w-px -translate-y-1/2 bg-brass" />
        </div>

        <ol className="relative grid grid-cols-1 gap-x-(--gutter) lg:grid-cols-5">
          {/* below lg the same line stands on its end and runs the whole list,
              rather than breaking into a segment per stop */}
          <span
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 block w-px bg-brass/20 lg:hidden"
          >
            <motion.span
              className="absolute inset-0 block origin-top bg-brass"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: drawn ? 1 : 0 }}
              transition={{ duration: 1.1, ease: EASE }}
            />
          </span>

          {STAGES.map((stage, i) => (
            <li
              key={stage.title}
              className={cn(
                "relative pt-8 pl-6 lg:pl-0",
                i > 0 && "mt-10 lg:mt-0",
                // leader lines of differing length, so the row is not a flat grid
                i % 2 === 1 ? "lg:pt-20" : "lg:pt-10",
              )}
            >
              {/* the tick this stop hangs from */}
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 block h-px w-2 bg-brass lg:h-2 lg:w-px lg:-translate-y-1"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-0 left-0 hidden w-px bg-brass/25 lg:block",
                  i % 2 === 1 ? "h-20" : "h-10",
                )}
              />

              <p className="type-mono-xs tabular-nums text-brass-ink">{pad2(i + 1)}</p>
              <h3 className="type-display mt-3 text-d4 text-on-ink">
                {stage.title}
              </h3>
              <p className="mt-3 max-w-[42ch] text-on-ink-muted lg:max-w-none">
                {stage.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

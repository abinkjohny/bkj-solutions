"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Project, Typology } from "@/types/projects";
import { ProjectCard } from "./project-card";
import { KitchenElevation } from "@/components/illustrations";
import { cn } from "@/lib/utils/common/cn";

const EASE = [0.16, 1, 0.3, 1] as const;

/** An irregular mosaic that repeats every six cards and always fills 12. */
const LAYOUT = [
  { span: "lg:col-span-7", aspect: "landscape", offset: "" },
  { span: "lg:col-span-5", aspect: "portrait", offset: "lg:mt-24" },
  { span: "lg:col-span-5", aspect: "portrait", offset: "" },
  { span: "lg:col-span-7", aspect: "landscape", offset: "lg:mt-16" },
  { span: "lg:col-span-6", aspect: "landscape", offset: "" },
  { span: "lg:col-span-6", aspect: "portrait", offset: "lg:mt-20" },
] as const;

const FILTERS: ("All" | Typology)[] = [
  "All",
  "Residential",
  "Commercial",
  "Renovation",
];

export function ProjectGrid({
  projects,
  initialFilter = "All",
}: {
  projects: Project[];
  initialFilter?: "All" | Typology;
}) {
  const [filter, setFilter] = useState<"All" | Typology>(initialFilter);
  const reduced = useReducedMotion();

  const shown =
    filter === "All" ? projects : projects.filter((p) => p.typology === filter);

  return (
    <>
      <div className="sheet pt-10">
        <h2 className="sr-only">All projects</h2>
        <div
          role="group"
          aria-label="Filter projects by type"
          className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-hairline-ink pt-6"
        >
          {FILTERS.map((option) => {
            const active = option === filter;
            const count =
              option === "All"
                ? projects.length
                : projects.filter((p) => p.typology === option).length;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                aria-pressed={active}
                className={cn(
                  "type-mono-xs relative cursor-pointer pb-2 transition-colors duration-(--dur-interact)",
                  active ? "text-brass-ink" : "text-on-ink-muted hover:text-on-ink",
                )}
              >
                {option}
                <span className="ml-2 tabular-nums opacity-60">{count}</span>
                {active ? (
                  <motion.span
                    layoutId="filter-rule"
                    className="absolute inset-x-0 bottom-0 block h-px bg-brass"
                    transition={{ duration: reduced ? 0 : 0.24, ease: EASE }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="sheet pt-16 pb-(--section-y)">
        {shown.length ? (
          <motion.ul
            layout={!reduced}
            className="grid grid-cols-1 items-start gap-x-(--gutter) gap-y-20 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-28"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((project, i) => {
                const cell = LAYOUT[i % LAYOUT.length];
                return (
                  <motion.li
                    key={project.slug}
                    layout={!reduced}
                    initial={reduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduced ? undefined : { opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.24, ease: EASE }}
                    className={cn("min-w-0", cell.span, cell.offset)}
                  >
                    <ProjectCard
                      project={project}
                      aspect={cell.aspect}
                      priority={i < 2}
                      wipeFrom={i % 2 === 0 ? "left" : "right"}
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 46vw"
                    />
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <div className="flex flex-col items-start gap-8 py-16">
            <KitchenElevation className="w-[320px] text-brass-ink opacity-[0.22]" />
            <p className="type-display text-d3 text-on-ink">
              Nothing handed over under that heading yet.
            </p>
            <button
              type="button"
              onClick={() => setFilter("All")}
              className="type-mono-xs cursor-pointer text-brass-ink underline underline-offset-4"
            >
              Show all projects
            </button>
          </div>
        )}
      </div>
    </>
  );
}

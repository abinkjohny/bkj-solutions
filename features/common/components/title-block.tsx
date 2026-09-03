"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { pad2 } from "@/lib/utils/common/format";

const EASE = [0.16, 1, 0.3, 1] as const;

type Sheet = {
  /** Left-hand cell: the firm, or a project code on a detail page. */
  title: string;
  /** Right-hand cell under the code: a revision on a detail page. */
  revision?: string;
  section: string;
  index: number;
  total: number;
};

const DEFAULT: Sheet = {
  title: "BKJ · SOLUTIONS",
  section: "",
  index: 1,
  total: 1,
};

const SheetContext = createContext<{
  sheet: Sheet;
  setSheet: (s: Partial<Sheet>) => void;
}>({ sheet: DEFAULT, setSheet: () => {} });

export function TitleBlockProvider({ children }: { children: ReactNode }) {
  const [sheet, setSheetState] = useState<Sheet>(DEFAULT);
  const setSheet = useCallback((s: Partial<Sheet>) => {
    setSheetState((prev) => {
      const next = { ...prev, ...s };
      const same =
        next.title === prev.title &&
        next.revision === prev.revision &&
        next.section === prev.section &&
        next.index === prev.index &&
        next.total === prev.total;
      return same ? prev : next;
    });
  }, []);
  const value = useMemo(() => ({ sheet, setSheet }), [sheet, setSheet]);

  return (
    <SheetContext.Provider value={value}>{children}</SheetContext.Provider>
  );
}

/**
 * Watches the page's sections and keeps the title block's sheet index in step
 * with whichever one currently owns the viewport.
 */
export function SheetTracker({
  sections,
  title = DEFAULT.title,
  revision,
}: {
  sections: { id: string; label: string }[];
  title?: string;
  revision?: string;
}) {
  const { setSheet } = useContext(SheetContext);

  useEffect(() => {
    const nodes = sections
      .map((s, i) => {
        const el = document.getElementById(s.id);
        return el ? { el, label: s.label, index: i + 1 } : null;
      })
      .filter((n): n is { el: HTMLElement; label: string; index: number } => !!n);

    if (!nodes.length) return;

    // Track how much of the viewport each section owns and promote the leader,
    // rather than firing on whichever boundary was crossed last.
    const ratios = new Map<Element, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) ratios.set(e.target, e.intersectionRatio);
        let best = nodes[0];
        let bestRatio = -1;
        for (const n of nodes) {
          const r = ratios.get(n.el) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            best = n;
          }
        }
        setSheet({
          title,
          revision,
          section: best.label,
          index: best.index,
          total: nodes.length,
        });
      },
      { threshold: [0, 0.15, 0.3, 0.5, 0.75, 1] },
    );

    for (const n of nodes) observer.observe(n.el);
    return () => observer.disconnect();
  }, [sections, title, revision, setSheet]);

  return null;
}

/**
 * The title block: a fixed panel in the bottom-left corner carrying the firm,
 * the section you are in and the sheet index. Hairline border, no blur, no
 * background wash — it reads as a stamp on the drawing rather than a widget.
 *
 * Below md it is replaced by the brass scroll-progress rule.
 */
export function TitleBlock() {
  const { sheet } = useContext(SheetContext);
  const reduced = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed bottom-0 left-0 z-40 hidden md:block"
      aria-hidden="true"
    >
      <div className="m-6 border border-hairline-ink bg-ink/80">
        <div className="flex items-stretch divide-x divide-[color:var(--hairline-on-ink)]">
          <div className="px-3 py-2">
            <span className="type-mono-xs block text-on-ink">{sheet.title}</span>
            {sheet.revision ? (
              <span className="type-mono-xs block text-on-ink-muted">
                {sheet.revision}
              </span>
            ) : null}
          </div>
          <div className="min-w-[9.5rem] px-3 py-2">
            <span className="type-mono-xs block truncate text-on-ink-muted">
              {sheet.section || "—"}
            </span>
          </div>
          <div className="relative overflow-hidden px-3 py-2">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={sheet.index}
                className="type-mono-xs block tabular-nums text-brass-ink"
                initial={reduced ? false : { y: "-110%" }}
                animate={{ y: "0%" }}
                exit={reduced ? { opacity: 0 } : { y: "110%" }}
                transition={{ duration: 0.24, ease: EASE }}
              >
                {pad2(sheet.index)} / {pad2(sheet.total)}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The mobile stand-in for the title block: a 2px brass rule at the top edge. */
export function ScrollProgressRule() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className="fixed inset-x-0 top-0 z-50 h-0.5 md:hidden"
      aria-hidden="true"
    >
      <div
        className="h-full origin-left bg-brass"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

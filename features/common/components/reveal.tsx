"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils/common/cn";

const EASE = [0.16, 1, 0.3, 1] as const;

const CLOSED = {
  left: "inset(0 100% 0 0)",
  right: "inset(0 0 0 100%)",
  bottom: "inset(100% 0 0 0)",
} as const;

/**
 * Images and surfaces enter under a clip-path wipe from their leading edge —
 * never a fade-and-slide. Under reduced motion the content is simply there.
 */
export function Reveal({
  children,
  className,
  from = "left",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  from?: keyof typeof CLOSED;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ clipPath: CLOSED[from] }}
      animate={{ clipPath: inView ? "inset(0 0 0 0)" : CLOSED[from] }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * A display headline rising out of an overflow mask, one line at a time.
 * Pass the line breaks explicitly — they are a typographic decision, not
 * something to leave to the browser.
 */
export function MaskedLines({
  lines,
  id,
  className,
  lineClassName,
  as: Tag = "h2",
  stagger = 0.12,
  delay = 0,
  play = "in-view",
}: {
  lines: string[];
  id?: string;
  className?: string;
  lineClassName?: string;
  as?: "h1" | "h2" | "h3" | "p";
  stagger?: number;
  delay?: number;
  /** "immediate" is used by the hero, which runs on load rather than on scroll. */
  play?: "in-view" | "immediate";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduced = useReducedMotion();
  const show = reduced || play === "immediate" || inView;

  return (
    <Tag id={id} className={className}>
      <span ref={ref} className="block">
        {lines.map((line, i) => (
          <span key={line} className={cn("line-mask", lineClassName)}>
            <motion.span
              className="block"
              initial={reduced ? false : { y: "115%" }}
              animate={show ? { y: "0%" } : { y: "115%" }}
              transition={{
                duration: 0.7,
                ease: EASE,
                delay: reduced ? 0 : delay + i * stagger,
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}

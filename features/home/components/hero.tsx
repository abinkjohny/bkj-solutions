"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { heroLiving } from "@/lib/images";
import { projects } from "@/content/projects";
import type { ImageRef, Project } from "@/types/projects";
import { DimensionLine } from "@/features/common/components/dimension-line";
import { LinkUnderline } from "@/features/common/components/link-underline";
import { MaskedLines } from "@/features/common/components/reveal";
import { cn } from "@/lib/utils/common/cn";
import { pad2 } from "@/lib/utils/common/format";

const EASE = [0.16, 1, 0.3, 1] as const;
const INTERVAL = 6000;

type Slide = { image: ImageRef; project?: Project };

/**
 * The opening frame is the studio shot the page has always led on — it keeps
 * `priority` and remains the LCP element. The three behind it are handed-over
 * projects, each credited, so the carousel argues the case rather than just
 * cycling scenery.
 */
const FOLLOWING = ["marrickville-flat", "newtown-cafe", "chatswood-clinic"];

const SLIDES: Slide[] = [
  { image: heroLiving },
  ...FOLLOWING.map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p))
    .map((project) => ({ image: project.cover, project })),
];

/** Wipe from the leading edge — the direction you are travelling. */
const closedFrom = (dir: number) =>
  dir >= 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";

export function Hero() {
  const reduced = useReducedMotion();
  const [[index, dir], setSlide] = useState<[number, number]>([0, 1]);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [armed, setArmed] = useState(false);

  const go = useCallback((delta: number) => {
    setSlide(([i]) => [(i + delta + SLIDES.length) % SLIDES.length, delta]);
  }, []);

  const goTo = useCallback((next: number) => {
    setSlide(([i]) => [next, next >= i ? 1 : -1]);
  }, []);

  // The load sequence gets to finish before anything starts moving.
  useEffect(() => {
    const t = setTimeout(() => setArmed(true), 1600);
    return () => clearTimeout(t);
  }, []);

  // Auto-advance: never under reduced motion, and never while the viewer is
  // hovering or tabbing through the hero.
  useEffect(() => {
    if (!armed || !playing || held || reduced) return;
    const id = setInterval(() => go(1), INTERVAL);
    return () => clearInterval(id);
  }, [armed, playing, held, reduced, go]);

  const slide = SLIDES[index];
  const upcoming = SLIDES[(index + 1) % SLIDES.length];

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex h-[92svh] min-h-[560px] flex-col overflow-hidden bg-ink"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
    >
      <div
        className="absolute inset-0"
        aria-roledescription="carousel"
        aria-label="Recent work"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className="absolute inset-0 z-[2]"
            initial={reduced || index === 0 ? false : { clipPath: closedFrom(dir) }}
            animate={{ clipPath: "inset(0 0 0 0%)" }}
            /* held in place beneath the incoming slide so the wipe reveals the
               next room over the last one, not over bare ink */
            exit={{ opacity: 1 }}
            transition={{ duration: reduced ? 0 : 0.7, ease: EASE }}
          >
            <Image
              src={slide.image.src}
              alt={slide.image.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              placeholder={slide.image.blurDataURL ? "blur" : undefined}
              blurDataURL={slide.image.blurDataURL}
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* the next room, fetched during the current one's six seconds */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-0">
          <Image
            src={upcoming.image.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* ink at 55%, so the photograph still reads as a room */}
      <div className="absolute inset-0 z-[3] bg-ink/55" />
      {/* legibility scrim: the flat 55% ink keeps the photograph readable as a
          room, this carries the type where the image goes bright */}
      <div
        className="absolute inset-x-0 bottom-0 z-[3] h-2/3"
        style={{
          background:
            "linear-gradient(to top, var(--ink) 0%, rgb(from var(--ink) r g b / 0.72) 30%, transparent 100%)",
        }}
      />
      {/* and again at the top, where the kicker and nav sit */}
      <div
        className="absolute inset-x-0 top-0 z-[3] h-2/5"
        style={{
          background:
            "linear-gradient(to bottom, rgb(from var(--ink) r g b / 0.55) 0%, transparent 100%)",
        }}
      />

      <div
        className="sheet relative z-[4] flex h-full flex-col justify-between pt-28 pb-12 md:pt-32 md:pb-16"
        /* only a keyboard visit holds the slideshow — clicking a control
           leaves it focused, which would otherwise stop it restarting */
        onFocusCapture={(e) => {
          if ((e.target as HTMLElement).matches?.(":focus-visible")) setHeld(true);
        }}
        onBlurCapture={() => setHeld(false)}
      >
        <motion.p
          className="type-mono-xs max-w-[34ch] text-on-ink sm:max-w-none"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.62 }}
        >
          Interiors · Renovation · Turnkey
          <span className="text-brass-ink"> — </span>
          Sydney &amp; regional NSW
        </motion.p>

        <div className="sheet-grid items-end">
          <div className="col-span-12 lg:col-span-7">
            <MaskedLines
              as="h1"
              id="hero-heading"
              play="immediate"
              delay={0.22}
              stagger={0.12}
              className="type-display text-d1 text-on-ink"
              lines={["We hand over rooms", "that match the drawing."]}
            />

            <motion.div
              className="mt-10"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.62 }}
            >
              <LinkUnderline href="/projects">See the projects</LinkUnderline>
            </motion.div>

            <motion.div
              className="mt-10 lg:mt-12"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.72 }}
            >
              <HeroControls
                index={index}
                playing={playing && !reduced}
                /* `armed` is false on the server and on the first client
                   render, so the control cannot cause a hydration mismatch
                   when the viewer prefers reduced motion */
                canPlay={armed && !reduced}
                onGo={go}
                onGoTo={goTo}
                onTogglePlay={() => setPlaying((p) => !p)}
              />
              <p aria-live="polite" className="sr-only">
                {`Slide ${index + 1} of ${SLIDES.length}. ${
                  slide.project
                    ? `${slide.project.name}, ${slide.project.city}, ${slide.project.year}.`
                    : slide.image.alt
                }`}
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        className="absolute right-(--margin-x) bottom-12 z-[4] hidden h-28 md:block"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.72 }}
      >
        <DimensionLine orientation="vertical" label="Scroll" decorative />
      </motion.div>
    </section>
  );
}

/**
 * Sheet indices rather than dots: each slide is numbered, and the active one
 * carries a brass rule, in the same vocabulary as the section dividers.
 */
function HeroControls({
  index,
  playing,
  canPlay,
  onGo,
  onGoTo,
  onTogglePlay,
}: {
  index: number;
  playing: boolean;
  canPlay: boolean;
  onGo: (delta: number) => void;
  onGoTo: (next: number) => void;
  onTogglePlay: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
      <ul className="flex items-center gap-4">
        {SLIDES.map((s, i) => {
          const active = i === index;
          return (
            <li key={s.image.src}>
              <button
                type="button"
                onClick={() => onGoTo(i)}
                aria-current={active ? "true" : undefined}
                aria-label={`Show slide ${i + 1} of ${SLIDES.length}${
                  s.project ? `: ${s.project.name}` : ""
                }`}
                className="group cursor-pointer py-2"
              >
                <span
                  className={cn(
                    "type-mono-xs block tabular-nums transition-colors duration-(--dur-interact)",
                    active
                      ? "text-brass-ink"
                      : "text-on-ink-muted group-hover:text-on-ink",
                  )}
                >
                  {pad2(i + 1)}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-1.5 block h-px w-full origin-left transition-transform duration-(--dur-interact) ease-(--ease-sheet)",
                    active ? "scale-x-100 bg-brass" : "scale-x-0 bg-brass",
                  )}
                />
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onGo(-1)}
          aria-label="Previous slide"
          className="control-radius cursor-pointer border border-hairline-ink p-2.5 text-on-ink transition-colors duration-(--dur-interact) hover:border-brass hover:text-brass-ink"
        >
          <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onGo(1)}
          aria-label="Next slide"
          className="control-radius cursor-pointer border border-hairline-ink p-2.5 text-on-ink transition-colors duration-(--dur-interact) hover:border-brass hover:text-brass-ink"
        >
          <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
        </button>
        {canPlay ? (
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={playing ? "Pause the slideshow" : "Play the slideshow"}
            className="control-radius cursor-pointer border border-hairline-ink p-2.5 text-on-ink transition-colors duration-(--dur-interact) hover:border-brass hover:text-brass-ink"
          >
            {playing ? (
              <Pause size={14} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Play size={14} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        ) : null}
      </div>

      <p className="type-mono-xs text-on-ink-muted">
        {SLIDES[index].project ? (
          <Link
            href={`/projects/${SLIDES[index].project.slug}`}
            className="transition-colors duration-(--dur-interact) hover:text-on-ink"
          >
            {SLIDES[index].project.name} · {SLIDES[index].project.city} ·{" "}
            {SLIDES[index].project.year}
          </Link>
        ) : (
          "Studio photograph"
        )}
      </p>
    </div>
  );
}

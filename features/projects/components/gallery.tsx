"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { ImageRef } from "@/types/projects";
import { useFocusTrap, useScrollLock } from "@/hooks/common/use-focus-trap";
import { cn } from "@/lib/utils/common/cn";
import { pad2 } from "@/lib/utils/common/format";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Six cells that between them never form an even row. */
const CELLS = [
  "lg:col-span-7",
  "lg:col-span-4 lg:col-start-9 lg:mt-28",
  "lg:col-span-5",
  "lg:col-span-6 lg:col-start-7 lg:mt-16",
  "lg:col-span-6 lg:col-start-2",
  "lg:col-span-4 lg:col-start-9",
];

export function Gallery({ images }: { images: ImageRef[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [origin, setOrigin] = useState(0);

  const show = useCallback((i: number) => {
    setOrigin(i);
    setOpen(i);
  }, []);

  return (
    <>
      <ul className="grid grid-cols-1 items-start gap-x-(--gutter) gap-y-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-24">
        {images.map((image, i) => (
          <li key={image.src} className={cn("min-w-0", CELLS[i % CELLS.length])}>
            <button
              type="button"
              onClick={() => show(i)}
              className="group block w-full cursor-zoom-in text-left"
              aria-label={`Open image ${i + 1} of ${images.length}: ${image.alt}`}
            >
              <motion.span
                layoutId={`gallery-${i}`}
                className="block overflow-hidden bg-graphite"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.w}
                  height={image.h}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 46vw"
                  placeholder={image.blurDataURL ? "blur" : undefined}
                  blurDataURL={image.blurDataURL}
                  className="h-auto w-full transition-transform duration-[600ms] ease-(--ease-sheet) motion-safe:group-hover:scale-[1.03]"
                />
              </motion.span>
              {image.caption ? (
                <span className="type-mono-xs mt-4 block text-on-ink-muted transition-colors duration-(--dur-interact) group-hover:text-brass-ink">
                  {image.caption}
                </span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null ? (
          <Lightbox
            images={images}
            index={open}
            origin={origin}
            onIndexChange={setOpen}
            onClose={() => setOpen(null)}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}

function Lightbox({
  images,
  index,
  origin,
  onIndexChange,
  onClose,
}: {
  images: ImageRef[];
  index: number;
  origin: number;
  onIndexChange: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const image = images[index];

  useFocusTrap(ref, true, onClose);
  useScrollLock(true);

  const go = useCallback(
    (delta: number) => {
      onIndexChange((index + delta + images.length) % images.length);
    },
    [index, images.length, onIndexChange],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${index + 1} of ${images.length}`}
      className="fixed inset-0 z-50 flex flex-col bg-ink"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0 }}
      transition={{ duration: 0.24, ease: EASE }}
    >
      <div className="sheet flex shrink-0 items-center justify-between py-5">
        <p className="type-mono-xs tabular-nums text-brass-ink">
          {pad2(index + 1)} / {pad2(images.length)}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="control-radius type-mono-xs flex cursor-pointer items-center gap-2 border border-hairline-ink px-3 py-2 text-on-ink"
        >
          <X size={14} strokeWidth={1.5} aria-hidden="true" />
          Close
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center px-4">
        <motion.div
          key={index}
          /* the shared-element morph only runs for the thumbnail actually
             clicked; stepping through afterwards crossfades instead */
          layoutId={index === origin ? `gallery-${index}` : undefined}
          className="relative flex max-h-full items-center justify-center"
          drag={reduced ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => {
            if (info.offset.x < -80 || info.velocity.x < -450) go(1);
            else if (info.offset.x > 80 || info.velocity.x > 450) go(-1);
          }}
          initial={reduced || index === origin ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.24, ease: EASE }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={image.w}
            height={image.h}
            sizes="90vw"
            placeholder={image.blurDataURL ? "blur" : undefined}
            blurDataURL={image.blurDataURL}
            className="max-h-[70svh] w-auto touch-pan-y object-contain select-none"
            draggable={false}
          />
        </motion.div>
      </div>

      <div className="sheet flex shrink-0 items-end justify-between gap-8 py-6">
        <p className="type-mono-xs max-w-[46ch] text-on-ink-muted">
          {image.caption ?? image.alt}
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            className="control-radius cursor-pointer border border-hairline-ink p-3 text-on-ink transition-colors duration-(--dur-interact) hover:border-brass hover:text-brass-ink"
            aria-label="Previous image"
          >
            <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="control-radius cursor-pointer border border-hairline-ink p-3 text-on-ink transition-colors duration-(--dur-interact) hover:border-brass hover:text-brass-ink"
            aria-label="Next image"
          >
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

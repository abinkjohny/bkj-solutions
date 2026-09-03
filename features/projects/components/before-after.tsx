"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import type { ImageRef } from "@/types/projects";

/**
 * Before and after, on one draggable comparison. The handle is a brass vertical
 * dimension line. Works with pointer, touch, and the arrow keys once focused.
 */
export function BeforeAfter({
  before,
  after,
}: {
  before: ImageRef;
  after: ImageRef;
}) {
  const [pos, setPos] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, next)));
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPos((p) => Math.max(0, p - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPos((p) => Math.min(100, p + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPos(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPos(100);
    }
  };

  return (
    <div
      ref={frameRef}
      className="relative aspect-3/2 w-full touch-pan-y overflow-hidden bg-graphite select-none"
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        setFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging.current) setFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        dragging.current = false;
        e.currentTarget.releasePointerCapture(e.pointerId);
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
    >
      <Image
        src={after.src}
        alt={after.alt}
        fill
        sizes="(max-width: 1024px) 92vw, 70vw"
        placeholder={after.blurDataURL ? "blur" : undefined}
        blurDataURL={after.blurDataURL}
        className="object-cover"
        draggable={false}
      />

      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={before.src}
          alt={before.alt}
          fill
          sizes="(max-width: 1024px) 92vw, 70vw"
          placeholder={before.blurDataURL ? "blur" : undefined}
          blurDataURL={before.blurDataURL}
          className="object-cover"
          draggable={false}
        />
      </div>

      <span className="type-mono-xs absolute top-4 left-4 bg-ink/70 px-2 py-1 text-on-ink">
        Before
      </span>
      <span className="type-mono-xs absolute top-4 right-4 bg-ink/70 px-2 py-1 text-on-ink">
        After
      </span>

      {/* the handle: a dimension line stood on its end */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Reveal more of the before or after photograph"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)}% before`}
        onKeyDown={onKeyDown}
        className="absolute inset-y-0 z-10 flex w-10 -translate-x-1/2 cursor-ew-resize flex-col items-center justify-between py-5 focus-visible:outline-2 focus-visible:outline-brass"
        style={{ left: `${pos}%` }}
      >
        <span className="block h-px w-4 shrink-0 bg-brass" />
        <span className="block w-px flex-1 bg-brass" />
        <span className="type-mono-xs shrink-0 rotate-180 bg-ink px-1 py-2 tabular-nums text-brass-ink [writing-mode:vertical-rl]">
          Drag
        </span>
        <span className="block w-px flex-1 bg-brass" />
        <span className="block h-px w-4 shrink-0 bg-brass" />
      </div>
    </div>
  );
}

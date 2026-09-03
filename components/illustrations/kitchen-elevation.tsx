import type { IllustrationProps } from "./types";

/** A kitchen run in elevation: wall units, worktop, base units and plinth. */
export function KitchenElevation({ className, title }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 216"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      vectorEffect="non-scaling-stroke"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* wall units */}
      <path d="M20 16h280v56H20z" />
      <path d="M90 16v56M160 16v56M230 16v56" />
      <path d="M50 66h10M120 66h10M190 66h10M260 66h10" />

      {/* worktop */}
      <path d="M20 118h280v8H20z" fill="currentColor" fillOpacity={0.06} />
      <path d="M20 118h280v8H20z" />

      {/* base units: a drawer bank, then doors */}
      <path d="M20 126h280v62H20z" />
      <path d="M90 126v62M160 126v62M230 126v62" />
      <path d="M20 146h70M20 166h70" />
      <path d="M40 136h30M40 156h30M40 176h30" />
      <path d="M120 154h10M190 154h10M260 154h10" />

      {/* plinth */}
      <path d="M28 188h264v10H28z" fill="currentColor" fillOpacity={0.06} />
      <path d="M28 188h264v10H28z" />

      {/* overall run, dimensioned */}
      <path d="M20 204v10M300 204v10M20 209h118M202 209h98" />
      <text
        x="170"
        y="213"
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        fontSize="11"
        letterSpacing="1.2"
        fontFamily="var(--font-plex-mono), monospace"
      >
        3600
      </text>
    </svg>
  );
}

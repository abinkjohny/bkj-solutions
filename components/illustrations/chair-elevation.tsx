import type { IllustrationProps } from "./types";

/** A lounge chair drawn in side elevation, with the seat height dimensioned. */
export function ChairElevation({ className, title }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 224 264"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      vectorEffect="non-scaling-stroke"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* back and seat slabs */}
      <path
        d="M52 34h16l16 116H68zM68 150h104v10H68z"
        fill="currentColor"
        fillOpacity={0.06}
      />
      <path d="M52 34h16l16 116H68z" />
      <path d="M68 150h104v10H68z" />

      {/* arm and its support */}
      <path d="M78 112h92M164 112v38" />

      {/* legs */}
      <path d="M164 160l6 74M74 160l-8 74" />

      {/* ground line */}
      <path d="M28 236h172" />

      {/* seat height, dimensioned */}
      <path d="M186 150h14M186 236h14M193 150v28M193 208v28" />
      <text
        x="193"
        y="198"
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        fontSize="11"
        letterSpacing="1.2"
        fontFamily="var(--font-plex-mono), monospace"
      >
        450
      </text>
    </svg>
  );
}

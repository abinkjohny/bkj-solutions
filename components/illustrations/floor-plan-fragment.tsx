import type { IllustrationProps } from "./types";

/**
 * A fragment of a floor plan: two walls in double line, a door opening with its
 * swing arc, and a dimension string beneath.
 */
export function FloorPlanFragment({
  className,
  title,
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 224"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      vectorEffect="non-scaling-stroke"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* wall bands — the only fill on the sheet */}
      <path
        d="M20 150h124v9H20zM222 150h84v9h-84zM20 40h9v119h-9z"
        fill="currentColor"
        fillOpacity={0.06}
        stroke="none"
      />

      {/* wall lines, broken at the door opening */}
      <path d="M20 150h124M222 150h84M20 159h124M222 159h84" />
      <path d="M20 40v119M29 40v110" />

      {/* door leaf, swung open, and its arc */}
      <path d="M146 155V79" />
      <path d="M146 79a76 76 0 0 1 76 76" strokeDasharray="3 4" />

      {/* dimension string */}
      <path d="M20 196v14M306 196v14M20 203h108M188 203h118" />
      <text
        x="158"
        y="207"
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        fontSize="11"
        letterSpacing="1.2"
        fontFamily="var(--font-plex-mono), monospace"
      >
        4200
      </text>
    </svg>
  );
}

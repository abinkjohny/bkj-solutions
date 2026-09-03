import type { IllustrationProps } from "./types";

/**
 * A section cut through a false ceiling, showing the slab above, the drop rods,
 * the cove pocket and the light throw off the wall.
 */
export function CeilingSection({ className, title }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      vectorEffect="non-scaling-stroke"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* structural slab */}
      <path d="M16 20h288v14H16z" fill="currentColor" fillOpacity={0.06} />
      <path d="M16 20h288M16 34h288" />

      {/* drop rods */}
      <path d="M60 34v56M120 34v56M180 34v56M232 34v56" />

      {/* false ceiling plane, stepping up into the cove at the wall */}
      <path
        d="M16 90h216v10H16zM248 62h24v38h-24z"
        fill="currentColor"
        fillOpacity={0.06}
      />
      <path d="M16 90h216v10H16z" />
      <path d="M248 62h24v38h-24" />
      <path d="M232 90v10" />

      {/* the wall the cove washes */}
      <path d="M290 34v146M282 62v118" />

      {/* concealed strip and its throw */}
      <path d="M240 74h12" strokeWidth={2} />
      <path
        d="M254 76l24 26M254 84l22 40M254 92l16 52"
        strokeDasharray="2 5"
      />

      {/* cove depth, dimensioned */}
      <path d="M200 62h-14M200 100h-14M193 62v8M193 92v8" />
      <text
        x="193"
        y="86"
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        fontSize="11"
        letterSpacing="1.2"
        fontFamily="var(--font-plex-mono), monospace"
      >
        150
      </text>
    </svg>
  );
}

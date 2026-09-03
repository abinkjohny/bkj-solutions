import type { IllustrationProps } from "./types";

/**
 * The hatch a draughtsman fills a cut section with — used here as a background
 * texture. Drawn as explicit strokes rather than a <pattern> so the component
 * needs no generated id and can render on the server.
 */
export function HatchTile({ className, title }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      vectorEffect="non-scaling-stroke"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path d="M-400 400L0 0M-384 400L16 0M-368 400L32 0M-352 400L48 0M-336 400L64 0M-320 400L80 0M-304 400L96 0M-288 400L112 0M-272 400L128 0M-256 400L144 0M-240 400L160 0M-224 400L176 0M-208 400L192 0M-192 400L208 0M-176 400L224 0M-160 400L240 0M-144 400L256 0M-128 400L272 0M-112 400L288 0M-96 400L304 0M-80 400L320 0M-64 400L336 0M-48 400L352 0M-32 400L368 0M-16 400L384 0M0 400L400 0M16 400L416 0M32 400L432 0M48 400L448 0M64 400L464 0M80 400L480 0M96 400L496 0M112 400L512 0M128 400L528 0M144 400L544 0M160 400L560 0M176 400L576 0M192 400L592 0M208 400L608 0M224 400L624 0M240 400L640 0M256 400L656 0M272 400L672 0M288 400L688 0M304 400L704 0M320 400L720 0M336 400L736 0M352 400L752 0M368 400L768 0M384 400L784 0M400 400L800 0" strokeOpacity={0.06} />
    </svg>
  );
}

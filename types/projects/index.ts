/**
 * The shape of everything on this site that counts as proof.
 *
 * `content/projects.ts` re-exports these so the client only ever has to open
 * one file.
 */

export type ImageRef = {
  src: string;
  alt: string;
  caption?: string;
  w: number;
  h: number;
  /** Tiny inline JPEG used as the `placeholder="blur"` source. */
  blurDataURL?: string;
};

export type Typology = "Residential" | "Commercial" | "Renovation";

export type Project = {
  slug: string;
  /** Sheet number shown in the title block, e.g. "BKJ-2024-11". */
  code: string;
  name: string;
  typology: Typology;
  city: string;
  year: number;
  areaSqm: number;
  durationWeeks: number;
  scope: string[];
  /** 2–3 sentences, specific about the constraint solved. */
  summary: string;
  cover: ImageRef;
  gallery: ImageRef[];
  beforeAfter?: { before: ImageRef; after: ImageRef };
};

import type { Project, Typology } from "@/types/projects";
import * as img from "@/lib/images";

export type { Project, ImageRef, Typology } from "@/types/projects";

/**
 * Everything BKJ has handed over, in the order it was handed over.
 *
 * This is the one file to edit. Photographs live in `lib/images.ts`; swap the
 * sources there and the projects below pick them up unchanged.
 */
export const projects: Project[] = [
  {
    slug: "surry-hills-apartment",
    code: "BKJ-2026-01",
    name: "Surry Hills apartment",
    typology: "Residential",
    city: "Sydney",
    year: 2026,
    areaSqm: 116,
    durationWeeks: 14,
    scope: [
      "Full interiors",
      "Kitchen",
      "Wardrobes and storage",
      "Bulkheads and lighting",
      "Painting and finishing",
    ],
    summary:
      "A fourth-floor flat with one good wall of light and strata by-laws that allow no drilling before 9am or after 4pm, and none at all on Sundays. We moved the kitchen to the shorter wall so the living room could keep the light, and built the joinery in our Alexandria workshop so the noisy days on site came down to eleven.",
    cover: img.surryHillsCover,
    gallery: [
      img.surryHillsShelving,
      img.surryHillsSofa,
      img.surryHillsBedroom,
      img.surryHillsKitchen,
      img.surryHillsTextile,
      img.surryHillsBathroom,
    ],
  },
  {
    slug: "chatswood-clinic",
    code: "BKJ-2026-02",
    name: "Chatswood dental clinic",
    typology: "Commercial",
    city: "Sydney",
    year: 2026,
    areaSqm: 242,
    durationWeeks: 16,
    scope: [
      "Fit-out",
      "Services coordination",
      "Joinery",
      "Flooring and wall protection",
      "Signage",
    ],
    summary:
      "A six-chair practice that could not afford to close, so we worked one half at a time and handed each half back cleaned and compliant before opening the next. Every surface had to survive twice-daily disinfectant, which ruled out the veneer the client first asked for. We built the sample wall, they chose the compact laminate, and nothing has been re-done since.",
    cover: img.chatswoodCover,
    gallery: [
      img.chatswoodReception,
      img.chatswoodProcedure,
      img.chatswoodCorridor,
      img.chatswoodWashroom,
      img.chatswoodRecovery,
      img.chatswoodLounge,
    ],
  },
  {
    slug: "newtown-cafe",
    code: "BKJ-2026-03",
    name: "King Street café",
    typology: "Commercial",
    city: "Newtown",
    year: 2026,
    areaSqm: 135,
    durationWeeks: 11,
    scope: [
      "Fit-out",
      "Bar and counter joinery",
      "Loose and fixed seating",
      "Lighting",
      "Kitchen coordination",
    ],
    summary:
      "Eleven weeks from empty shell to first coffee, because the lease started billing on the first of April whether the place opened or not. Council would not approve a kitchen exhaust up the street façade, so the kitchen went to the rear courtyard and the counter took its place at the front. That gave the room sixty-four covers instead of the fifty the client had budgeted for.",
    cover: img.newtownCover,
    gallery: [
      img.newtownCounter,
      img.newtownTerrace,
      img.newtownBanquette,
      img.newtownCorner,
      img.newtownLounge,
      img.newtownRugs,
    ],
  },
  {
    slug: "marrickville-flat",
    code: "BKJ-2026-04",
    name: "Marrickville two-bedroom",
    typology: "Renovation",
    city: "Sydney",
    year: 2026,
    areaSqm: 72,
    durationWeeks: 9,
    scope: [
      "Strip-out",
      "Interiors",
      "Kitchen",
      "Wardrobes",
      "Bathroom renovation",
    ],
    summary:
      "A 1998 walk-up bought by a couple who had given notice on their rental and were moving in nine weeks whatever happened. We stripped it back to plaster, kept the existing plumbing lines to save three weeks of chasing walls, and put the money that saved into storage — thirteen running metres of it in seventy-two square metres.",
    cover: img.marrickvilleCover,
    gallery: [
      img.marrickvilleBedroom,
      img.marrickvilleKitchen,
      img.marrickvilleDining,
      img.marrickvilleLiving,
      img.marrickvilleBedroomTwo,
      img.marrickvilleSink,
    ],
    beforeAfter: { before: img.marrickvilleBefore, after: img.marrickvilleAfter },
  },
];

export const typologies: Typology[] = [
  "Residential",
  "Commercial",
  "Renovation",
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** The project after this one, wrapping at the end of the list. */
export function nextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}

/** The firm's own details, used by the enquiry section, footer and JSON-LD. */
export const firm = {
  name: "BKJ Solutions",
  legalName: "BKJ Solutions Interiors Pty Ltd",
  founded: 2026,
  handedOver: 4,
  phone: "0450 370 369",
  phoneHref: "tel:+61450370369",
  email: "info@bkjs.com.au",
  address: {
    locality: "Wollongong",
    region: "NSW",
    country: "AU",
  },
  hours: "Monday to Saturday, 8.30am – 5pm",
  abn: "54 118 902 447",
  licence: "NSW builder licence 302188C",
  siteUrl: "https://bkjs.com.au",
} as const;

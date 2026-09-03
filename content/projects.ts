import type { Project, Rating, Typology } from "@/types/projects";
import * as img from "@/lib/images";

export type { Project, ImageRef, Rating, Typology } from "@/types/projects";

/**
 * Everything BKJ has handed over, in the order it was handed over.
 *
 * This is the one file to edit. Photographs live in `lib/images.ts`; swap the
 * sources there and the projects below pick them up unchanged.
 */
export const projects: Project[] = [
  {
    slug: "surry-hills-apartment",
    code: "BKJ-2024-07",
    name: "Surry Hills apartment",
    typology: "Residential",
    city: "Sydney",
    year: 2024,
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
    rating: {
      overall: 4.8,
      design: 4.9,
      execution: 4.8,
      timeliness: 4.6,
      quote:
        "They measured the flat twice before quoting and the estimate did not move after that. What I remember most is that the by-laws were their problem to solve and not mine — in fourteen weeks I never once heard from the strata committee.",
      client: "R. Callaghan",
      clientRole: "Homeowner",
    },
  },
  {
    slug: "bowral-house",
    code: "BKJ-2023-11",
    name: "Bowral house",
    typology: "Residential",
    city: "Southern Highlands",
    year: 2023,
    areaSqm: 358,
    durationWeeks: 26,
    scope: [
      "Full interiors",
      "Joinery and wardrobes",
      "Kitchen and butler's pantry",
      "Flooring",
      "Lighting design",
      "Terrace and veranda",
    ],
    summary:
      "Three generations in one house, so the brief was really two living rooms that can be shut off from each other. The blackbutt came from trees milled on the family's own land, seasoned eleven months before we cut a single joint. A wet March cost us three weeks, which went into the fortnightly report the week it happened rather than into an excuse at handover.",
    cover: img.bowralCover,
    gallery: [
      img.bowralLiving,
      img.bowralDining,
      img.bowralMaster,
      img.bowralVeranda,
      img.bowralGuest,
      img.bowralFamily,
    ],
    rating: {
      overall: 4.9,
      design: 5.0,
      execution: 4.9,
      timeliness: 4.7,
      quote:
        "We lost three weeks to the March rain. I knew about it the same week it happened, not at handover, and the revised date they gave me in March was the date we actually moved in. That is the whole reason I would use them again.",
      client: "Dr. S. Vaughan",
      clientRole: "Homeowner",
    },
  },
  {
    slug: "chatswood-clinic",
    code: "BKJ-2024-03",
    name: "Chatswood dental clinic",
    typology: "Commercial",
    city: "Sydney",
    year: 2024,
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
    rating: {
      overall: 4.6,
      design: 4.5,
      execution: 4.8,
      timeliness: 4.6,
      quote:
        "We did not close for a single day. They worked one half of the clinic at a time and gave each half back cleaned and ready before touching the next.",
      client: "Dr. A. Nguyen",
      clientRole: "Director, Chatswood Dental",
    },
  },
  {
    slug: "newtown-cafe",
    code: "BKJ-2023-06",
    name: "King Street café",
    typology: "Commercial",
    city: "Newtown",
    year: 2023,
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
    rating: {
      overall: 4.7,
      design: 4.8,
      execution: 4.6,
      timeliness: 4.9,
      quote:
        "The exhaust ruling would have killed the lease. They redrew the kitchen into the courtyard in four days and we opened on the date written in the agreement.",
      client: "N. Fitzgerald",
      clientRole: "Owner, King Street Coffee",
    },
  },
  {
    slug: "paddington-terrace",
    code: "BKJ-2023-02",
    name: "Paddington terrace",
    typology: "Renovation",
    city: "Sydney",
    year: 2023,
    areaSqm: 204,
    durationWeeks: 32,
    scope: [
      "Structural repair",
      "Roof and rafter restoration",
      "Interiors",
      "Joinery restoration",
      "Rewiring and replumbing",
    ],
    summary:
      "An 1890s terrace in a heritage conservation area, with a sound frame and thirty years of water in the south wall. We opened the ceiling in week two, found the rafter ends gone, and stopped for a fortnight to get an engineer's drawing and a heritage sign-off before spending anything on finishes. The hardwood parquet is the original floor — lifted board by board, numbered, and relaid over a new screed.",
    cover: img.paddingtonCover,
    gallery: [
      img.paddingtonFormal,
      img.paddingtonParquet,
      img.paddingtonEntry,
      img.paddingtonBedroom,
      img.paddingtonStudy,
      img.paddingtonSitting,
    ],
    beforeAfter: { before: img.paddingtonBefore, after: img.paddingtonAfter },
    rating: {
      overall: 4.9,
      design: 4.9,
      execution: 5.0,
      timeliness: 4.4,
      quote:
        "They stopped work for two weeks to get an engineer's drawing for the roof, and told me it would cost more and take longer before they had spent a dollar of it. Anyone can finish a room. Not everyone gives you the bad news in week two.",
      client: "P. Thomson",
      clientRole: "Homeowner",
    },
  },
  {
    slug: "pyrmont-office",
    code: "BKJ-2024-09",
    name: "Pyrmont office floor",
    typology: "Commercial",
    city: "Sydney",
    year: 2024,
    areaSqm: 483,
    durationWeeks: 18,
    scope: [
      "Fit-out",
      "Workstations and meeting rooms",
      "Acoustic treatment",
      "Services coordination",
      "Access control coordination",
    ],
    summary:
      "One floor for a team that was going to double inside eighteen months, so half of it is fitted out and half is serviced, floored and deliberately left open. Sound was the real problem: an open soffit over a hard floor left the meeting rooms leaking at 58 dB until we added felt baffles and carpet plank, which we priced against the contingency rather than as a variation.",
    cover: img.pyrmontCover,
    gallery: [
      img.pyrmontMeeting,
      img.pyrmontBreakout,
      img.pyrmontFocus,
      img.pyrmontFloor,
      img.pyrmontPartitions,
      img.pyrmontClientLounge,
    ],
    rating: {
      overall: 4.5,
      design: 4.4,
      execution: 4.6,
      timeliness: 4.5,
      quote:
        "The acoustic problem was found by them and not by us, and the fix was priced against the contingency we had already agreed instead of arriving as a variation at the end.",
      client: "M. Doherty",
      clientRole: "Facilities head, Ventrix Systems",
    },
  },
  {
    slug: "parramatta-road-showroom",
    code: "BKJ-2023-09",
    name: "Parramatta Road showroom",
    typology: "Commercial",
    city: "Leichhardt",
    year: 2023,
    areaSqm: 288,
    durationWeeks: 15,
    scope: [
      "Fit-out",
      "Display joinery",
      "Lighting design",
      "Shopfront and signage",
      "Flooring",
    ],
    summary:
      "A furnishings brand that wanted eleven room sets in a floor that honestly holds eight. We built the display bays as demountable frames on a 600mm module so the whole floor can be reset over a weekend by the client's own staff. They have changed it four times since and have not needed to call us for any of them.",
    cover: img.parramattaCover,
    gallery: [
      img.parramattaVignette,
      img.parramattaNiche,
      img.parramattaRoomSet,
      img.parramattaRoomSetTwo,
      img.parramattaDisplayRun,
      img.parramattaCornerSet,
    ],
    rating: {
      overall: 4.4,
      design: 4.6,
      execution: 4.3,
      timeliness: 4.3,
      client: "K. Sanderson",
      clientRole: "Director, Halden Retail",
    },
  },
  {
    slug: "marrickville-flat",
    code: "BKJ-2025-01",
    name: "Marrickville two-bedroom",
    typology: "Renovation",
    city: "Sydney",
    year: 2025,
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
    rating: {
      overall: 4.7,
      design: 4.6,
      execution: 4.7,
      timeliness: 5.0,
      quote:
        "Nine weeks, and we moved in on the ninth week. The storage is the thing — it is a small flat and we have not had to buy a single cupboard since.",
      client: "A. and D. Pearce",
      clientRole: "Homeowners",
    },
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

const round1 = (n: number) => Math.round(n * 10) / 10;

const mean = (pick: (r: Rating) => number) =>
  round1(projects.reduce((sum, p) => sum + pick(p.rating), 0) / projects.length);

/** Aggregate scores, computed from the projects above — never hand-written. */
export const aggregate = {
  count: projects.length,
  overall: mean((r) => r.overall),
  design: mean((r) => r.design),
  execution: mean((r) => r.execution),
  timeliness: mean((r) => r.timeliness),
};

/** The firm's own details, used by the enquiry section, footer and JSON-LD. */
export const firm = {
  name: "BKJ Solutions",
  legalName: "BKJ Solutions Interiors Pty Ltd",
  founded: 2014,
  handedOver: 140,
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

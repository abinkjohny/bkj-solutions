/** The options in the enquiry form's project-type select, shared by the form
 *  and the route handler so the two cannot drift apart. */
export const PROJECT_TYPES = [
  "Residential interiors",
  "Commercial or retail fit-out",
  "Renovation or remodelling",
  "Modular kitchen or joinery",
  "Turnkey project",
  "Something else",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

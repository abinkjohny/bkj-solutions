/** 358 -> "358". Areas are quoted in square metres, as they are on site here. */
export function formatArea(sqm: number) {
  return new Intl.NumberFormat("en-AU").format(sqm);
}

/** One decimal, always shown: 5 -> "5.0". */
export function formatScore(n: number) {
  return n.toFixed(1);
}

/** 1 -> "01", used for sheet indices and list numbering. */
export function pad2(n: number) {
  return String(n).padStart(2, "0");
}

/* ------------------------------------------------------------------ */
/*  Shared design tokens for the Atlas hub UI (HexagonHub, TeamDashboard). */
/*  Kept in their own module so the two components can both import them */
/*  without creating a circular import between them.                    */
/*                                                                      */
/*  Palette: indigo/blue, matching RYTAIL's own --primary (#6366f1) and */
/*  dark background family, instead of the original warm brown/olive.  */
/* ------------------------------------------------------------------ */

export const COLOR = {
  bg: "#0f1117",
  panelBg: "rgba(99,102,241,.05)",
  panelBorder: "rgba(99,102,241,.18)",
  hairline: "rgba(230,232,239,.08)",

  neutral100: "#E6E8EF",
  neutral200: "#C7CBDA",
  neutral300: "#A9AEC2",
  neutral400: "#8B90A1",
  neutral500: "#6B7086",
  neutral600: "#4D5266",

  accent300: "#A5A8F5",
  accent400: "#8184EF",
  accent500: "#6366F1",
  accent600: "#4F52D9",

  accent2_300: "#93C5FD",
  accent2_400: "#60A5FA",
  accent2_500: "#3B82F6",
  accent2_600: "#2563EB",
} as const;

export const FONT_HEADING = "'Alfa Slab One', cursive";
export const FONT_BODY = "'Figtree', sans-serif";

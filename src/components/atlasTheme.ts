/* ------------------------------------------------------------------ */
/*  Shared design tokens for the Atlas hub UI (HexagonHub, TeamDashboard). */
/*  Kept in their own module so the two components can both import them */
/*  without creating a circular import between them.                    */
/* ------------------------------------------------------------------ */

export const COLOR = {
  bg: "#201e1d",
  panelBg: "rgba(249,244,237,.045)",
  panelBorder: "rgba(249,244,237,.09)",
  hairline: "rgba(249,244,237,.08)",

  neutral100: "#F3ECE0",
  neutral200: "#E4DACB",
  neutral300: "#C9BCA8",
  neutral400: "#A79A85",
  neutral500: "#8C8070",
  neutral600: "#6B6156",

  accent300: "#E3A67D",
  accent400: "#DB8F5C",
  accent500: "#D67F48",
  accent600: "#B8663A",

  accent2_300: "#A8B98A",
  accent2_400: "#93A874",
  accent2_500: "#7A8A5E",
  accent2_600: "#626F4A",
} as const;

export const FONT_HEADING = "'Alfa Slab One', cursive";
export const FONT_BODY = "'Figtree', sans-serif";

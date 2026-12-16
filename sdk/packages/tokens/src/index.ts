export const themes = ["light", "dark"] as const;
export type Theme = (typeof themes)[number];

/** Attribute for a themed subtree. Set it before SSR or hydration when possible. */
export const themeAttribute = "data-yws-theme" as const;

export {selectedPalette, selectedColorMode, brandPalette, installationProfile, paletteAttribute, resolvePalette} from "./palettes.js";

export {resolveTheme} from "./theme-policy.js";

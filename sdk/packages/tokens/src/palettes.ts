/** The build-stage materializer replaces this singleton for the chosen installation. */
export const selectedPalette = "olive" as const;
export const selectedColorMode = "adaptive" as const;
export const brandPalette = Object.freeze({tile: "#565449", foreground: "#FFFBF4"});
export const installationProfile = Object.freeze({palette: selectedPalette, colorMode: selectedColorMode, brand: brandPalette});
export const paletteAttribute = "data-yws-palette" as const;
export function resolvePalette(value?: unknown): typeof selectedPalette {
  if (value !== undefined && value !== null && String(value).trim() && String(value).trim().toLowerCase() !== selectedPalette) throw new RangeError("Palette is fixed at build time");
  return selectedPalette;
}

import type { ColorThemeDefinition, ColorThemeKey } from "../types";
import { ice-flowersDeepsea } from "./ice-flowers-deepsea";
import { ice-flowersNeutral } from "./ice-flowers-neutral";
import { ice-flowersNeo } from "./ice-flowers-neo";
import { lightPlus } from "./light-plus";
import { solarizedLight } from "./solarized-light";
import { paper } from "./paper";

/**
 * The theme registry.
 *
 * To add a theme: create a sibling module exporting a `ColorThemeDefinition`,
 * add its key to `ColorThemeKey` in `../types.ts`, and register it below.
 */
export const COLOR_THEMES: Record<ColorThemeKey, ColorThemeDefinition> = {
  "ice-flowers-deepsea": ice-flowersDeepsea,
  "ice-flowers-neutral": ice-flowersNeutral,
  "ice-flowers-neo": ice-flowersNeo,
  "light-plus": lightPlus,
  "solarized-light": solarizedLight,
  paper,
};

export const DEFAULT_COLOR_THEME: ColorThemeKey = "ice-flowers-neutral";

export const AVAILABLE_COLOR_THEMES = Object.entries(COLOR_THEMES).map(
  ([key, def]) => ({ key: key as ColorThemeKey, label: def.label }),
);

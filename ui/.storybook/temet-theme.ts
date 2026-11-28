// Storybook's own interface (sidebar, toolbar, docs pages) in each temet theme and accent.
// Storybook's theming takes literal colours, so these repeat the values of
// ui/src/theme/themes/*.css and the accent choices in ui/src/theme/theme.css; change both
// together. The keys of `storybookThemes` and `accentColours` are the names in the toolbar and the
// URL (&globals=theme:<name>;accent:<name>).
import { create, type ThemeVars } from "storybook/theming";

const shared = {
  brandTitle: "temet design",
  appBorderRadius: 2,
  inputBorderRadius: 2,
  // The theme's faces (src/theme/fonts.css). The docs pages load them; the sidebar falls back.
  fontBase: '"Archivo Variable", Archivo, system-ui, sans-serif',
  fontCode: '"IBM Plex Mono", ui-monospace, monospace',
};

const grounds = {
  dark: {
    base: "dark",
    appBg: "#14101a",
    appContentBg: "#1b1622",
    appPreviewBg: "#14101a",
    appBorderColor: "#ffffff24",
    barBg: "#1b1622",
    barTextColor: "#a8a0b4",
    textColor: "#f7f6f9",
    textMutedColor: "#a8a0b4",
    textInverseColor: "#14101a",
    inputBg: "#241d2d",
    inputBorder: "#ffffff3d",
    inputTextColor: "#f7f6f9",
    buttonBg: "#241d2d",
    buttonBorder: "#ffffff3d",
    booleanBg: "#241d2d",
  },
  light: {
    base: "light",
    appBg: "#efedf2",
    appContentBg: "#ffffff",
    appPreviewBg: "#efedf2",
    appBorderColor: "#14101a24",
    barBg: "#ffffff",
    barTextColor: "#685e78",
    textColor: "#1b1622",
    textMutedColor: "#685e78",
    textInverseColor: "#ffffff",
    inputBg: "#ffffff",
    inputBorder: "#14101a3d",
    inputTextColor: "#1b1622",
    buttonBg: "#f7f6f9",
    buttonBorder: "#14101a3d",
    booleanBg: "#efedf2",
  },
} as const;

type ThemeName = keyof typeof grounds;

/** Each accent's fill (blue-3) and its text step on each ground (blue-5 dark, blue-2 light). */
export const accentColours: Record<string, { fill: string; text: Record<ThemeName, string> }> = {
  violet: { fill: "#5b21b6", text: { dark: "#a66bff", light: "#4c1d95" } },
  magenta: { fill: "#d41b6f", text: { dark: "#f77cb3", light: "#b5155c" } },
};
export const defaultThemeName = "dark";
export const defaultAccentName = "violet";

/** Storybook's interface for one theme and accent; an unknown name falls back to the default. */
export function storybookTheme(theme: string, accent: string = defaultAccentName): ThemeVars {
  const t: ThemeName = theme in grounds ? (theme as ThemeName) : (defaultThemeName as ThemeName);
  const a = accentColours[accent] ?? accentColours[defaultAccentName];
  return create({
    ...shared,
    ...grounds[t],
    colorPrimary: a.fill,
    colorSecondary: t === "dark" ? a.fill : a.text.light,
    barSelectedColor: a.text[t],
    barHoverColor: a.text[t],
    booleanSelectedBg: a.fill,
  });
}

export const darkTheme: ThemeVars = storybookTheme("dark");
export const lightTheme: ThemeVars = storybookTheme("light");
export const storybookThemes: Record<string, ThemeVars> = { dark: darkTheme, light: lightTheme };

/** Kept for code that imported the single dark theme by this name. */
export const temetTheme = darkTheme;

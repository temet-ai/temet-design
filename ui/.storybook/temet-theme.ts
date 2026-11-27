// Storybook's own interface (sidebar, toolbar, docs pages) in each temet theme. Storybook's
// theming takes literal colours, so these repeat the values of ui/src/theme/themes/*.css; change
// both together. The keys of `storybookThemes` are the theme names in the toolbar and the URL
// (&globals=theme:<name>).
import { create, type ThemeVars } from "storybook/theming";

const shared = {
  brandTitle: "temet design",
  appBorderRadius: 2,
  inputBorderRadius: 2,
  // The theme's faces (src/theme/fonts.css). The docs pages load them; the sidebar falls back.
  fontBase: '"Archivo Variable", Archivo, system-ui, sans-serif',
  fontCode: '"IBM Plex Mono", ui-monospace, monospace',
};

export const darkTheme: ThemeVars = create({
  ...shared,
  base: "dark",
  colorPrimary: "#d41b6f",
  colorSecondary: "#d41b6f",
  appBg: "#14101a",
  appContentBg: "#1b1622",
  appPreviewBg: "#14101a",
  appBorderColor: "#ffffff24",
  barBg: "#1b1622",
  barTextColor: "#a8a0b4",
  barSelectedColor: "#f77cb3",
  barHoverColor: "#f77cb3",
  textColor: "#f7f6f9",
  textMutedColor: "#a8a0b4",
  textInverseColor: "#14101a",
  inputBg: "#241d2d",
  inputBorder: "#ffffff3d",
  inputTextColor: "#f7f6f9",
  buttonBg: "#241d2d",
  buttonBorder: "#ffffff3d",
  booleanBg: "#241d2d",
  booleanSelectedBg: "#d41b6f",
});

export const lightTheme: ThemeVars = create({
  ...shared,
  base: "light",
  colorPrimary: "#d41b6f",
  colorSecondary: "#b5155c",
  appBg: "#efedf2",
  appContentBg: "#ffffff",
  appPreviewBg: "#efedf2",
  appBorderColor: "#14101a24",
  barBg: "#ffffff",
  barTextColor: "#685e78",
  barSelectedColor: "#b5155c",
  barHoverColor: "#b5155c",
  textColor: "#1b1622",
  textMutedColor: "#685e78",
  textInverseColor: "#ffffff",
  inputBg: "#ffffff",
  inputBorder: "#14101a3d",
  inputTextColor: "#1b1622",
  buttonBg: "#f7f6f9",
  buttonBorder: "#14101a3d",
  booleanBg: "#efedf2",
  booleanSelectedBg: "#d41b6f",
});

export const storybookThemes: Record<string, ThemeVars> = { dark: darkTheme, light: lightTheme };
export const defaultThemeName = "dark";

/** Kept for code that imported the single dark theme by this name. */
export const temetTheme = darkTheme;

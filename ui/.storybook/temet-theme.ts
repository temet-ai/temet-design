// Storybook's own interface (sidebar, toolbar, docs pages) in the temet colours.
import { create } from "storybook/theming";

export const temetTheme = create({
  base: "dark",
  brandTitle: "temet design",
  colorPrimary: "#d41b6f",
  colorSecondary: "#d41b6f",
  appBg: "#14101a",
  appContentBg: "#1b1622",
  appPreviewBg: "#14101a",
  appBorderColor: "#ffffff24",
  appBorderRadius: 2,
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
  inputBorderRadius: 2,
  buttonBg: "#241d2d",
  buttonBorder: "#ffffff3d",
  booleanBg: "#241d2d",
  booleanSelectedBg: "#d41b6f",
  // The theme's faces (src/theme/fonts.css). The docs pages load them; the sidebar falls back.
  fontBase: '"Archivo Variable", Archivo, system-ui, sans-serif',
  fontCode: '"IBM Plex Mono", ui-monospace, monospace',
});

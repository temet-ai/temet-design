import { addons } from "storybook/manager-api";
import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events";
import { accentColours, defaultAccentName, defaultThemeName, storybookTheme, storybookThemes } from "./temet-theme";

// Storybook's interface follows the theme and the accent chosen in the toolbar (the `theme`
// global that @storybook/addon-themes sets, and the `accent` global from preview.tsx). The first
// paint reads them from the URL so a link with &globals=theme:light opens light without a flash.
const urlGlobals = new URLSearchParams(window.location.search).get("globals") ?? "";
const fromUrl = (key: string, known: object, fallback: string) => {
  const value = decodeURIComponent(urlGlobals.match(new RegExp(`(?:^|;)${key}:([^;]+)`))?.[1] ?? "");
  return value in known ? value : fallback;
};
let theme = fromUrl("theme", storybookThemes, defaultThemeName);
let accent = fromUrl("accent", accentColours, defaultAccentName);
// manager-head.html styles the sidebar by these attributes.
const mark = () => Object.assign(document.documentElement.dataset, { tmTheme: theme, tmAccent: accent });
mark();

addons.setConfig({ theme: storybookTheme(theme, accent), sidebar: { showRoots: true } });

addons.register("temet/theme", (api) => {
  const apply = ({ globals }: { globals?: Record<string, unknown> }) => {
    const t = String(globals?.theme ?? defaultThemeName);
    const a = String(globals?.accent ?? defaultAccentName);
    if (!(t in storybookThemes) || !(a in accentColours)) return;
    theme = t;
    accent = a;
    mark();
    api.setOptions({ theme: storybookTheme(theme, accent) });
  };
  api.on(SET_GLOBALS, apply);
  api.on(GLOBALS_UPDATED, apply);
});

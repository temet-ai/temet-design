import { addons } from "storybook/manager-api";
import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events";
import { defaultThemeName, storybookThemes } from "./temet-theme";

// Storybook's interface follows the theme chosen in the toolbar (the `theme` global that
// @storybook/addon-themes sets). The first paint reads it from the URL so a link with
// &globals=theme:light opens light without a flash.
const fromUrl = new URLSearchParams(window.location.search).get("globals")?.match(/(?:^|;)theme:([^;]+)/)?.[1];
const initialName = decodeURIComponent(fromUrl ?? "") in storybookThemes ? decodeURIComponent(fromUrl ?? "") : defaultThemeName;
// manager-head.html styles the sidebar by this attribute.
document.documentElement.dataset.tmTheme = initialName;

addons.setConfig({ theme: storybookThemes[initialName], sidebar: { showRoots: true } });

addons.register("temet/theme", (api) => {
  const apply = ({ globals }: { globals?: Record<string, unknown> }) => {
    const name = String(globals?.theme ?? defaultThemeName);
    const theme = storybookThemes[name];
    if (!theme) return;
    document.documentElement.dataset.tmTheme = name;
    api.setOptions({ theme });
  };
  api.on(SET_GLOBALS, apply);
  api.on(GLOBALS_UPDATED, apply);
});

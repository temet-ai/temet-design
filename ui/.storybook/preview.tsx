import type { Preview } from "@storybook/react-vite";
import type { ArgTypesEnhancer } from "storybook/internal/types";
import { UPDATE_GLOBALS } from "storybook/internal/core-events";
import { withThemeByClassName } from "@storybook/addon-themes";
import { DocsContainer, type DocsContainerProps } from "@storybook/addon-docs/blocks";
import { useEffect, useState } from "react";
import { FocusStyleManager } from "@blueprintjs/core";
import "../src/theme";
import "../src/theme/fonts.css";
import { defaultAccentName, defaultThemeName, storybookTheme } from "./temet-theme";
import { DocsPage } from "./DocsPage";

// The themes in the toolbar, by name, and the classes each puts on <html>. Blueprint's dark theme
// is the class bp6-dark and its light theme is the absence of it; ui/src/theme/themes/*.css set the
// tokens for each. On <html> the class also reaches the portals that popovers, dialogs and toasts
// render into. The names are what a story URL takes: &globals=theme:light.
const themes: Record<string, string> = { dark: "bp6-dark tm-theme-dark", light: "tm-theme-light" };
const themeClassList = [...new Set(Object.values(themes).flatMap((c) => c.split(" ")))];

// Creating the decorator also registers the themes with the toolbar menu.
const themeDecorator = withThemeByClassName({ themes, defaultTheme: defaultThemeName, parentSelector: "html" });

// Docs pages with no story of their own get no decorator, so the theme is also applied from the
// globals here, and the docs container follows it.
let currentTheme = defaultThemeName;
const themeListeners = new Set<(name: string) => void>();
function applyTheme(name: unknown) {
  currentTheme = typeof name === "string" && name in themes ? name : defaultThemeName;
  const html = document.documentElement;
  html.classList.remove(...themeClassList);
  html.classList.add(...themes[currentTheme].split(" "));
  themeListeners.forEach((listen) => listen(currentTheme));
}
const urlGlobals = new URLSearchParams(window.location.search).get("globals") ?? "";
const fromUrl = (key: string) => decodeURIComponent(urlGlobals.match(new RegExp(`(?:^|;)${key}:([^;]+)`))?.[1] ?? "");
applyTheme(fromUrl("theme") || defaultThemeName);

// The accent choices in the toolbar, by name, and the class each puts on <html>; the choices'
// values are in ui/src/theme/theme.css. A link takes &globals=accent:magenta.
const accents: Record<string, string> = { violet: "tm-accent-violet", magenta: "tm-accent-magenta" };
let currentAccent = defaultAccentName;
function applyAccent(name: unknown) {
  const next = typeof name === "string" && name in accents ? name : defaultAccentName;
  const html = document.documentElement;
  if (next === currentAccent && html.classList.contains(accents[next])) return;
  currentAccent = next;
  html.classList.remove(...Object.values(accents));
  html.classList.add(accents[currentAccent]);
  themeListeners.forEach((listen) => listen(currentTheme));
}
applyAccent(fromUrl("accent") || defaultAccentName);

// A story that a docs page shows in its own frame (overlays do) loads without the globals; it
// takes the theme of the docs page around it, and follows it when the toolbar changes it.
function parentPreviewHtml(): HTMLElement | null {
  try {
    if (window.parent === window || !("__STORYBOOK_PREVIEW__" in window.parent)) return null;
    return window.parent.document.documentElement;
  } catch {
    return null;
  }
}
const parentHtml = parentPreviewHtml();
if (parentHtml) {
  const follow = () => {
    applyTheme(Object.keys(themes).find((n) => parentHtml.classList.contains(themes[n].split(" ")[0])));
    applyAccent(Object.keys(accents).find((n) => parentHtml.classList.contains(accents[n])));
  };
  follow();
  new MutationObserver(follow).observe(parentHtml, { attributes: true, attributeFilter: ["class"] });
}

// The docs page's own channel carries the toolbar's changes; the channel this module could reach
// when it loads is not the one the toolbar talks to.
type GlobalsEvent = { globals?: Record<string, unknown> };
function ThemedDocsContainer(props: DocsContainerProps) {
  const [look, setLook] = useState(`${currentTheme} ${currentAccent}`);
  useEffect(() => {
    const listen = () => setLook(`${currentTheme} ${currentAccent}`);
    themeListeners.add(listen);
    // Only the toolbar's own request: on a component's docs page the preview later emits
    // setGlobals and globalsUpdated carrying the page's starting theme, not the one chosen.
    const onUpdate = ({ globals }: GlobalsEvent) => {
      if (globals && "theme" in globals) applyTheme(globals.theme);
      if (globals && "accent" in globals) applyAccent(globals.accent);
    };
    const channel = props.context.channel;
    channel.on(UPDATE_GLOBALS, onUpdate);
    return () => {
      themeListeners.delete(listen);
      channel.off(UPDATE_GLOBALS, onUpdate);
    };
  }, [props.context.channel]);
  const [themeName, accentName] = look.split(" ");
  return <DocsContainer {...props} theme={storybookTheme(themeName, accentName)} />;
}

// Focus rings for the keyboard only, not after a mouse click.
FocusStyleManager.onlyShowFocusOnTabs();

// Controls by the prop's real type. Docgen lists every union's members, so each prop arrives as
// an enum; without this, a function or a ReactNode gets a radio per member and a boolean's radios
// hold the strings "false" and "true". A control a story sets itself is kept.
//   boolean                        -> false and true as radios on one line (no pill switch)
//   string, number                 -> a text or number field
//   a union of literals            -> radios on one line, or a select over five
//   anything else (functions, elements, objects, refs) -> no control; the type shows in the table
const literal = /^("[^"]*"|-?\d+(\.\d+)?)$/;
const controlsByType: ArgTypesEnhancer = ({ argTypes }) =>
  Object.fromEntries(
    Object.entries(argTypes).map(([name, a]) => {
      if (a.control !== undefined) return [name, a];
      const type = a.type as { name?: string; raw?: string } | undefined;
      const raw = (type?.raw ?? type?.name ?? "").replace(/ \| undefined$/, "");
      const members = (a.table?.type?.summary ?? "").split(" | ").map((m) => m.trim());
      if (raw === "boolean" || type?.name === "boolean")
        return [name, { ...a, control: { type: "inline-radio" }, options: [false, true] }];
      if (raw === "string" || type?.name === "string") return [name, { ...a, control: { type: "text" }, options: undefined }];
      if (raw === "number" || type?.name === "number") return [name, { ...a, control: { type: "number" }, options: undefined }];
      if (members.length > 1 && members.every((m) => literal.test(m))) {
        const options = members.map((m) => (m.startsWith('"') ? m.slice(1, -1) : Number(m)));
        return [name, { ...a, control: { type: options.length > 5 ? "select" : "inline-radio" }, options }];
      }
      return [name, { ...a, control: false }];
    }),
  );

const preview: Preview = {
  argTypesEnhancers: [controlsByType],
  // On a docs page ThemedDocsContainer sets the class; the decorator there re-applies the globals
  // its stories rendered with, which lag a toolbar change.
  decorators: [
    (Story, context) => {
      if (context.viewMode === "docs" || parentHtml) return Story();
      applyAccent(context.globals.accent);
      return themeDecorator(Story, context);
    },
  ],
  initialGlobals: { theme: defaultThemeName, accent: defaultAccentName },
  globalTypes: {
    accent: {
      description: "Accent colour",
      toolbar: {
        title: "Accent",
        icon: "paintbrush",
        items: Object.keys(accents).map((value) => ({ value, title: value[0].toUpperCase() + value.slice(1) })),
        dynamicTitle: true,
      },
    },
  },
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    controls: { expanded: true, sort: "requiredFirst", matchers: { color: /(background|color)$/i, date: /Date$/i } },
    docs: { container: ThemedDocsContainer, toc: false, page: DocsPage },
    viewport: {
      options: {
        w1214: { name: "1214 px", styles: { width: "1214px", height: "800px" }, type: "desktop" },
        w1440: { name: "1440 px", styles: { width: "1440px", height: "900px" }, type: "desktop" },
        w1755: { name: "1755 px", styles: { width: "1755px", height: "1000px" }, type: "desktop" },
      },
    },
    options: {
      storySort: {
        order: ["Start", ["Using the package", "Rules"], "Theme", ["Colours", "Type", "Motion"], "temet", "Pages", "Blueprint", "Herdr", ["Window", "Raster", "Colours"]],
      },
    },
    a11y: { context: "#storybook-root" },
  },
};

export default preview;

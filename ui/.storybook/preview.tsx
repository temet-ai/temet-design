import type { Preview } from "@storybook/react-vite";
import type { ArgTypesEnhancer } from "storybook/internal/types";
import { withThemeByDataAttribute } from "@storybook/addon-themes";
import { FocusStyleManager } from "@blueprintjs/core";
import "../src/theme";
import { temetTheme } from "./temet-theme";
import { DocsPage } from "./DocsPage";

// Dark only. Blueprint's dark theme is a class; on <html> and <body> it also reaches the
// portals that popovers, dialogs and toasts render into.
document.documentElement.classList.add("bp6-dark");
document.body.classList.add("bp6-dark");
// Focus rings for the keyboard only, not after a mouse click.
FocusStyleManager.onlyShowFocusOnTabs();

// No pills: a boolean prop's control is a pair of radios (false, true), as on the temet parts'
// own pages, in place of Storybook's rounded switch.
const booleansAsRadios: ArgTypesEnhancer = ({ argTypes }) =>
  Object.fromEntries(
    Object.entries(argTypes).map(([name, a]) => {
      const control = a.control as { type?: string } | undefined;
      return [name, control?.type === "boolean" ? { ...a, control: { type: "radio" }, options: [false, true] } : a];
    }),
  );

const preview: Preview = {
  argTypesEnhancers: [booleansAsRadios],
  tags: ["autodocs"],
  decorators: [
    // The attention colour is still Dawid's call: both candidates stay on the toolbar, yellow first.
    withThemeByDataAttribute({
      themes: { "Yellow attention": "yellow", "Accent attention": "accent" },
      defaultTheme: "Yellow attention",
      attributeName: "data-attention",
      parentSelector: "html",
    }),
  ],
  parameters: {
    layout: "padded",
    controls: { expanded: true, sort: "requiredFirst", matchers: { color: /(background|color)$/i, date: /Date$/i } },
    docs: { theme: temetTheme, toc: false, page: DocsPage },
    viewport: {
      options: {
        w1214: { name: "1214 px", styles: { width: "1214px", height: "800px" }, type: "desktop" },
        w1440: { name: "1440 px", styles: { width: "1440px", height: "900px" }, type: "desktop" },
        w1755: { name: "1755 px", styles: { width: "1755px", height: "1000px" }, type: "desktop" },
      },
    },
    options: {
      storySort: {
        order: ["Start", ["Using the package", "Rules"], "Theme", ["Colours", "Motion"], "temet", "Pages", "Blueprint", "Herdr", ["Window", "Raster", "Colours"]],
      },
    },
    a11y: { context: "#storybook-root" },
  },
};

export default preview;

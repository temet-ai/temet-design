import type { Preview } from "@storybook/react-vite";
import { withThemeByDataAttribute } from "@storybook/addon-themes";
import { FocusStyleManager } from "@blueprintjs/core";
import "../src/theme";
import { temetTheme } from "./temet-theme";

// Dark only. Blueprint's dark theme is a class; on <html> and <body> it also reaches the
// portals that popovers, dialogs and toasts render into.
document.documentElement.classList.add("bp6-dark");
document.body.classList.add("bp6-dark");
// Focus rings for the keyboard only, not after a mouse click.
FocusStyleManager.onlyShowFocusOnTabs();

const preview: Preview = {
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
    docs: { theme: temetTheme, toc: true },
    viewport: {
      options: {
        w1214: { name: "1214 px", styles: { width: "1214px", height: "800px" }, type: "desktop" },
        w1440: { name: "1440 px", styles: { width: "1440px", height: "900px" }, type: "desktop" },
        w1755: { name: "1755 px", styles: { width: "1755px", height: "1000px" }, type: "desktop" },
      },
    },
    options: {
      storySort: {
        order: ["Start", "Rules", "Theme", "Motion", "temet", "Blueprint", "Pages"],
      },
    },
    a11y: { context: "#storybook-root" },
  },
};

export default preview;

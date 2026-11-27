import type { Preview } from "@storybook/react-vite";
import type { ArgTypesEnhancer } from "storybook/internal/types";
import { FocusStyleManager } from "@blueprintjs/core";
import "../src/theme";
import "../src/theme/fonts.css";
import { temetTheme } from "./temet-theme";
import { DocsPage } from "./DocsPage";

// Dark only. Blueprint's dark theme is a class; on <html> and <body> it also reaches the
// portals that popovers, dialogs and toasts render into.
document.documentElement.classList.add("bp6-dark");
document.body.classList.add("bp6-dark");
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
  tags: ["autodocs"],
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
        order: ["Start", ["Using the package", "Rules"], "Theme", ["Colours", "Type", "Motion"], "temet", "Pages", "Blueprint", "Herdr", ["Window", "Raster", "Colours"]],
      },
    },
    a11y: { context: "#storybook-root" },
  },
};

export default preview;

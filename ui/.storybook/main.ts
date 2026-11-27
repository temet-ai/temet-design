import { fileURLToPath } from "node:url";
import type { StorybookConfig } from "@storybook/react-vite";
import remarkGfm from "remark-gfm";

const config: StorybookConfig = {
  stories: ["../src/docs/*.mdx", "../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: [
    // remark-gfm: the docs pages use Markdown tables, which MDX 3 does not parse without it.
    { name: "@storybook/addon-docs", options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } } },
    "@storybook/addon-a11y",
    "@storybook/addon-themes",
    "@storybook/addon-links",
    "storybook-addon-pseudo-states",
    "@whitespace/storybook-addon-html",
    "@storybook/addon-mcp",
  ],
  framework: { name: "@storybook/react-vite", options: {} },
  features: {
    // The theme menu in the toolbar sets the ground; the backgrounds tool would offer others.
    backgrounds: false,
    // The component manifest that @storybook/addon-mcp serves to agents.
    componentsManifest: true,
    // Storybook's "Get started" checklist in the sidebar.
    sidebarOnboardingChecklist: false,
  },
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
  // Stories import parts from "@temet-ai/design", so each story's code shows the import line an
  // app writes. Vite does not read tsconfig paths; this alias points the name at the source.
  viteFinal: (config) => {
    config.resolve ??= {};
    const prev = config.resolve.alias;
    config.resolve.alias = [
      ...(Array.isArray(prev) ? prev : Object.entries(prev ?? {}).map(([find, replacement]) => ({ find, replacement: String(replacement) }))),
      { find: /^@temet-ai\/design$/, replacement: fileURLToPath(new URL("../src/index.ts", import.meta.url)) },
    ];
    return config;
  },
  typescript: {
    // react-docgen-typescript, so that Blueprint parts re-exported from src/ keep Blueprint's
    // props and JSDoc in the docs tables and the component manifest. It needs TypeScript's JS
    // API, which TypeScript 7 does not have: the package pins TypeScript 5.9.
    reactDocgen: "react-docgen-typescript",
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      shouldExtractValuesFromUnion: true,
      shouldRemoveUndefinedFromOptional: true,
      // Keep props declared in src/ and in Blueprint; drop React's DOM attributes and anything
      // Blueprint marks deprecated, so the tables show only what an app should use.
      propFilter: (prop) => {
        if (prop.description.includes("@deprecated")) return false;
        const file = prop.parent?.fileName ?? prop.declarations?.[0]?.fileName ?? "";
        return !file.includes("node_modules") || file.includes("@blueprintjs");
      },
    },
  },
};

export default config;

// Used by Storybook (it merges this config) and by `vite build` for the package.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { tokeniseBlueprint } from "./build/tokenise-blueprint.ts";

export default defineConfig(({ command }) => ({
  plugins: [tokeniseBlueprint(), react()],
  // Storybook runs its own build; the library build below is for `npm run build` only.
  build:
    command === "build" && !process.env.STORYBOOK
      ? {
          lib: { entry: "src/index.ts", formats: ["es"], fileName: "index", cssFileName: "theme" },
          rollupOptions: { external: [/^react($|\/)/, /^react-dom($|\/)/, /^@blueprintjs\/(core|icons|select|table|datetime|labs)($|\/)(?!lib\/css)/] },
          sourcemap: true,
        }
      : undefined,
}));

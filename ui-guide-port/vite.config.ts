// Builds the package for any React app, Vite or Next.js: one ES module per source file (so apps load only what they
// use), React left to the app, every part's CSS gathered into dist/styles.css, and a part's "use client" line kept so
// Next.js renders it on the client.
import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const SRC = path.resolve(import.meta.dirname, "src");

export default defineConfig({
  plugins: [
    react(),
    // base.css (body, links, focus ring, selection) is opt-in for an app that wants the system's page defaults.
    // fonts.css loads the three faces from npm; the app's bundler resolves its @imports.
    { name: "opt-in-css", generateBundle() {
      for (const f of ["base", "fonts"]) this.emitFile({ type: "asset", fileName: `${f}.css`, source: fs.readFileSync(path.join(SRC, `foundations/css/${f}.css`), "utf8") });
    } },
  ],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: { entry: path.join(SRC, "index.ts"), formats: ["es"], cssFileName: "styles" },
    rollupOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/],
      output: {
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].js",
      },
    },
  },
});

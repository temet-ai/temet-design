// Builds guide/motion.js from src/foundations/motion.ts, so the guide and the components move the same way.
import path from "node:path";
import { defineConfig } from "vite";

const UI = path.resolve(import.meta.dirname, "..");
export default defineConfig({
  // The guide has its own stylesheet; leave the module's CSS import out of this build.
  plugins: [{ name: "no-css", enforce: "pre", load(id) { return id.endsWith(".css") ? "" : undefined; } }],
  build: {
    minify: false,
    outDir: path.resolve(UI, "..", "guide"),
    emptyOutDir: false,
    copyPublicDir: false,
    cssCodeSplit: false,
    lib: { entry: path.join(UI, "src/foundations/motion.ts"), name: "MOTION", formats: ["iife"], fileName: () => "motion.js" },
    rollupOptions: { output: { banner: "// Built from ui/src/foundations/motion.ts by npm run build:guide-motion. Edit that file, not this one." } },
  },
});

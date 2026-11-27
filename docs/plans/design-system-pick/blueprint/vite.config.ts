import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// file:// cannot load module scripts, so emit one classic script and load it with defer.
const classicScript = (): Plugin => ({
  name: "classic-script",
  enforce: "post",
  transformIndexHtml(html) {
    return html.replace(/<script type="module" crossorigin/g, "<script defer").replace(/ crossorigin/g, "");
  },
});
export default defineConfig({
  plugins: [react(), classicScript()],
  build: { modulePreload: false, chunkSizeWarningLimit: 3000, rollupOptions: { output: { format: "iife", codeSplitting: false } } },
});

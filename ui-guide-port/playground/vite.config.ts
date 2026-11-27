// The playground: every part of the package on one page, by layer, to look at while building. npm run dev.
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({ root: import.meta.dirname, base: "./", plugins: [react()], server: { host: "127.0.0.1", port: 5180 } });

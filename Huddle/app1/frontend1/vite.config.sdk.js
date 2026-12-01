import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist-sdk",
    emptyOutDir: true,
    lib: {
      entry: path.resolve(__dirname, "src/sdk/index.jsx"),
      name: "Huddle",
      formats: ["iife", "es"],
      fileName: (format) => (format === "iife" ? "huddle.iife.js" : "huddle.es.js"),
    },
  },
});

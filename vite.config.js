import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { readFile } from "node:fs/promises";

const revealModuleAsset = {
  name: "reveal-module-asset",
  apply: "build",
  async generateBundle() {
    const source = await readFile(
      new URL("./src/js/components/reveal.js", import.meta.url),
      "utf8",
    );
    this.emitFile({ type: "asset", fileName: "reveal.js", source });
  },
};

export default defineConfig(({ mode }) => ({
  publicDir: "public",
  plugins: [tailwindcss(), revealModuleAsset],
  build: {
    outDir: "assets/dist",
    emptyOutDir: mode === "production",
    cssCodeSplit: false,
    rollupOptions: {
      input: "src/js/app.js",
      output: {
        format: "iife",
        entryFileNames: "app.js",
        assetFileNames: (info) => {
          const name = info.names?.[0] ?? info.name ?? "";
          return name.endsWith(".css") ? "app.css" : "[name][extname]";
        },
      },
    },
  },
}));

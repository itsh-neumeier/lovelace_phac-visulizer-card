import { defineConfig } from "vite";

export default defineConfig({
  build: {
    target: "es2022",
    outDir: "dist/designer",
    emptyOutDir: false,
    sourcemap: false,
    rollupOptions: {
      input: {
        designer: "designer.html",
      },
    },
  },
});

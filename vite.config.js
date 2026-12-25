import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      // Preserve the Next.js-style "@/*" -> "src/*" import alias used across the codebase.
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    port: 3000,
    host: true,
  },
  preview: {
    port: 3000,
    host: true,
  },
  // Use the automatic JSX runtime (react/jsx-runtime) so JSX compiles without a
  // global `React` in scope. The codebase imports hooks as named exports and
  // never references the `React` global, so classic mode would throw
  // "React is not defined" at runtime.
  esbuild: {
    jsx: "automatic",
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
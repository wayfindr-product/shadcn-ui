import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import path from "node:path"

// GitHub Pages serves a project site from /<repo-name>/. Set BASE_PATH in the
// deploy workflow; local dev and a custom domain use "/".
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  build: { outDir: process.env.OUT_DIR || "dist" },
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
})

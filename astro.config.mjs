import { defineConfig } from "astro/config"

export default defineConfig({
  site: "https://aliqyan.github.io",
  base: "/thread-mania",
  // GitHub Pages ignores folders that start with an underscore, such as the default "_astro".
  build: { assets: "assets" },
})

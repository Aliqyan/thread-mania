import { defineConfig } from "astro/config"

export default defineConfig({
  // The address is also in public/CNAME, which tells GitHub Pages to use it.
  site: "https://thread-mania.com",
  // GitHub Pages ignores folders that start with an underscore, such as the default "_astro".
  build: { assets: "assets" },
})

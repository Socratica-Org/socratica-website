// @ts-check
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  output: "server",
  site: "https://socratica.info",
  devToolbar: {
    enabled: false,
  },
  adapter: cloudflare({
    prerenderEnvironment: "node",
    // Encodes images with Sharp at build time, so image.service below applies.
    imageService: { build: "compile", runtime: "cloudflare-binding" },
  }),
  image: {
    service: {
      entrypoint: "astro/assets/services/sharp",
      // Cloudflare stops a build after 20 minutes, and at the default effort of
      // 4 a build without cached images takes longer. 2 is over 4 times faster
      // for files about 3% larger.
      config: { avif: { effort: 2 } },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [react()],
});

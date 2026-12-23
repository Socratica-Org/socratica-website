import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  // The Socratica account, so a deploy can't land in another one.
  accountId: "1b73f3b431990627b60f30eb75d9bb6c",
  worker: {
    name: "website",
    compatibilityDate: "2026-04-09",
    compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
    entrypoint: "@astrojs/cloudflare/entrypoints/server",
    // A Worker with a domain loses its workers.dev address unless it asks to
    // keep it.
    workersDev: true,
    observability: { enabled: true },
    domains: ["socratica.info"],
    env: {
      ASSETS: bindings.assets(),
    },
  },
});

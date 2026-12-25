import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "portfolio",
    compatibilityDate: "2026-07-05",
    domains: ["felix-hoffmann.dev"],
    workersDev: true,
    previewUrls: true,
    assets: { notFoundHandling: "404-page" },
  },
});

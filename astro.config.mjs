// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://jalenchen.me",
  // /card is for the NFC tag, so it stays out of the sitemap (and search).
  integrations: [sitemap({ filter: (page) => !page.includes("/card") })],
  devToolbar: { enabled: false },
  markdown: {
    // Code blocks stay monochrome (design.md §6, prose styles).
    syntaxHighlight: false,
  },
});

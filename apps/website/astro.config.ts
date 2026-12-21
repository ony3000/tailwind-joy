import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import starlight from "@astrojs/starlight";
import tailwindcss from "@tailwindcss/vite";
import { sidebar, site } from "./src/catalog";

export default defineConfig({
  site,
  output: "static",
  integrations: [
    starlight({
      title: "Tailwind Joy",
      favicon: "/logo.svg",
      expressiveCode: { defaultProps: { wrap: true } },
      credits: false,
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/ony3000/tailwind-joy",
        },
      ],
      defaultLocale: "root",
      locales: {
        root: { label: "English", lang: "en" },
        ko: { label: "한국어", lang: "ko" },
      },
      sidebar,
      customCss: ["./src/style.css"],
      components: {
        ThemeProvider: "./src/components/ThemeProvider.astro",
        Header: "./src/components/Header.astro",
        Hero: "./src/components/Hero.astro",
      },
    }),
    react(),
  ],
  vite: { plugins: [tailwindcss()] },
});

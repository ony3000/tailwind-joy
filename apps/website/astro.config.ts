import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import starlight from "@astrojs/starlight";
import tailwindcss from "@tailwindcss/vite";
import { getDeployment } from "./scripts/deployment";
import { sidebar } from "./src/catalog";
import { redirects } from "./vercel.json";

export default defineConfig({
  site: getDeployment(process.env).site,
  output: "static",
  // Also generate redirect HTML when the build is hosted without Vercel.
  redirects: Object.fromEntries(
    redirects.map(({ source, destination }) => [source, destination]),
  ),
  integrations: [
    starlight({
      title: "Tailwind Joy",
      favicon: "/logo.svg",
      head: [
        {
          tag: "link",
          attrs: {
            rel: "apple-touch-icon",
            sizes: "180x180",
            href: "/apple-touch-icon.png",
          },
        },
      ],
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

// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Used for absolute canonical / Open Graph URLs. Change when a custom domain is added.
  site: "https://timespend-sandy.vercel.app",
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  vite: {
    plugins: [tailwindcss()],
  },
});

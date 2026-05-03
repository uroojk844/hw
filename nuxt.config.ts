import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  modules: ["@nuxt/icon", "@nuxtjs/color-mode", "@pinia/nuxt"],
  vite: {
    plugins: [tailwindcss()],
  },
  ssr: true,
  pages: true,
  css: ["~/assets/css/main.css"],
  app: {
    head: {
      title: "HireWalk — Find Walk-in Interviews & Remote Jobs",
      link: [
        {
          href: "https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap",
          rel: "stylesheet",
        },
      ],
    },
  },
});
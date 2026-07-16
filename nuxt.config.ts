const scssOptions = {
  api: "modern-compiler" as const,

  additionalData: '@use "~/assets/scss/_tokens.scss" as *;',
};

export default defineNuxtConfig({
  ssr: true,

  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  typescript: {
    strict: true,
    typeCheck: false,
  },

  css: ["~/assets/scss/main.scss"],

  vite: {
    css: {
      preprocessorOptions: {
        scss: scssOptions,
      },
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: "en" },
      viewport: "width=device-width, initial-scale=1",
      charset: "utf-8",
      meta: [
        {
          name: "description",
          content:
            "Browse smartphones, wearables and accessories. Filter by brand and price, sort and share results.",
        },
      ],
    },
  },
});

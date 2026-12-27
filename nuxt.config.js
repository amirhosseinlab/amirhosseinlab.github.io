import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-27',
  ssr: true,
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'fa', dir: 'rtl' },
    },
  },
  runtimeConfig: {
    public: {
      siteUrl: 'https://www.amirverse.ir',
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
})

export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  modules: [],
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_STRAPI_URL || 'https://quitus.wappiad.com/',
    },
  },
  app: {
    head: {
      title: 'Quitus - Renta de Autos',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Plataforma de renta de vehículos con la mejor flota y precios competitivos'
        },
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/png',
          href: '/logo-quitus.png'
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/icon?family=Material+Icons'
        },
      ],
    },
  },
})

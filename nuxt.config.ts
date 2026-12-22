
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  devtools: {
    enabled: true
  },

  modules: ['@pinia/nuxt'],

  css: [
    '~/assets/css/main.css',
    '@fortawesome/fontawesome-free/css/all.min.css'
  ],

  runtimeConfig: {
    public: {
      apiBase: 'https://dummyjson.com'
    }
  }
})

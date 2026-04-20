// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css', '~/assets/css/figma-shell.css'],
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'https://bambinoback-production.up.railway.app/api',
    },
  },
  app: {
    head: {
      title: 'Bambino — Suivi de grossesse connecté',
      meta: [
        { name: 'description', content: 'Votre compagnon de grossesse connecté. Suivez votre parcours, consultez vos rendez-vous et restez en contact avec votre équipe médicale.' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap' }
      ]
    }
  }
})

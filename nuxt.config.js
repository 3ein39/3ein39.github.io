// https://nuxt.com/docs/api/configuration/nuxt-config
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@vueuse/motion/nuxt'],
  app: {
    baseURL: '/',
  },
  runtimeConfig: {
    public: {
      siteUrl: 'https://3ein39.github.io',
    },
  },
  ssr: true,
  nitro: {
    preset: 'static',
    compatibilityDate: '2026-04-30',
    prerender: {
      routes: ['/', '/ar/', '/api/portfolio/en', '/api/portfolio/ar'],
    },
  },
})
// https://nuxt.com/docs/api/configuration/nuxt-config
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/fonts', 'motion-v/nuxt', '@nuxt/content'],
  content: {
    // Node's built-in SQLite: no native module to build.
    experimental: { sqliteConnector: 'native' },
  },
  css: ['~/assets/css/main.css'],
  fonts: {
    families: [
      { name: 'Space Grotesk', provider: 'google', weights: [400, 500, 600] },
      { name: 'IBM Plex Sans Arabic', provider: 'google', weights: [400, 500, 600], subsets: ['arabic'] },
    ],
  },
  experimental: {
    // Cross-fades the page when switching between the / and /ar/ routes.
    viewTransition: true,
  },
  app: {
    baseURL: '/',
    head: {
      // Icons are face crops of the profile photo (see public/).
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', href: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        // The hero photo (largest element on first paint) comes from Cloudinary.
        { rel: 'preconnect', href: 'https://res.cloudinary.com' },
      ],
      script: [
        {
          // Runs before first paint: apply the saved theme, else the OS preference.
          // Keep the storage key in sync with applyTheme() in pages/[[locale]].vue.
          innerHTML: "(function(){try{var t=localStorage.getItem('hussein-portfolio-theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}var r=document.documentElement;r.classList.toggle('dark',t==='dark');r.style.colorScheme=t}catch(e){}})()",
          tagPosition: 'head',
        },
        {
          // Cloudflare Web Analytics (cookie-free). Cloudflare's automatic
          // injection doesn't reach pages served by the Worker, so the beacon
          // is added here. The token is public; it only identifies the site.
          src: 'https://static.cloudflareinsights.com/beacon.min.js',
          defer: true,
          'data-cf-beacon': '{"token": "79e4390916924af8b7367d1c2ac99a1d"}',
          tagPosition: 'bodyClose',
        },
      ],
    },
  },
  runtimeConfig: {
    public: {
      siteUrl: 'https://husseinhany.dev',
    },
  },
  ssr: true,
  nitro: {
    preset: 'static',
    compatibilityDate: '2026-04-30',
    prerender: {
      routes: ['/', '/ar/', '/notes/', '/ar/notes/', '/sitemap.xml', '/api/portfolio/en', '/api/portfolio/ar'],
      // Follows links from the notes index to every note.
      crawlLinks: true,
    },
  },
})

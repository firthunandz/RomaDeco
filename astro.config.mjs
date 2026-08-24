import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://romacort.com',
  integrations: [
    sitemap({
      // /home remains available for old links, but / is the canonical Home URL.
      filter: (page) => new URL(page).pathname.replace(/\/$/, '') !== '/home'
    })
  ],
  vite: {
    plugins: [tailwindcss()],
    // Keep application scripts as same-origin assets so the production CSP does
    // not need to permit arbitrary inline JavaScript.
    build: {
      assetsInlineLimit: 0
    }
  }
})

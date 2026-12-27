import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

export default defineConfig({
  plugins: [svelte()],
  server: {
    proxy: {
      // API des Statistik-Servers (node server.js) im Dev-Modus durchreichen
      '/api': 'http://localhost:8080',
    },
  },
})

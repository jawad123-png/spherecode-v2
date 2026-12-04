import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PAGES, ROUTED } from './src/seo.js'

const root = dirname(fileURLToPath(import.meta.url))

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? (process.env.VITE_BASE || '/') : '/',
  server: { host: true, port: 5173 },
  build: {
    // one HTML entry per URL, written by scripts/gen-pages.mjs before the build
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        ...Object.fromEntries(ROUTED.map((k) => [k, resolve(root, `${PAGES[k].slug}/index.html`)])),
      },
    },
  },
}))

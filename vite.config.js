import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { tonette } from 'tonette/vite'

const to = (target, path) => ({ target, changeOrigin: true, rewrite: () => path })

// https://vitejs.dev/config/
export default defineConfig({
  resolve: { alias: { '@': new URL('./src', import.meta.url).pathname } },
  plugins: [react(), tailwindcss(), tonette()],
  server: {
    // Same routes as public/_redirects
    proxy: {
      '/live/dossier': to('https://dossier-cv.com', '/api/health'),
      '/live/apiforge': to('https://apiforge.info', '/robots.txt'),
    },
  },
})

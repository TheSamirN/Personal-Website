import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs'
import path from 'path'

// Serve any static project detail page that lives in public/<dir>/index.html
// (e.g. /Memex/, /home-splat/) so directory URLs don't fall through to the SPA in dev.
function serveProjectPages() {
  return {
    name: 'serve-project-pages',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = (req.url || '').split('?')[0]
        const clean = url.replace(/\/+$/, '')
        if (clean && !clean.includes('.')) {
          const filePath = path.resolve('public', '.' + clean, 'index.html')
          if (fs.existsSync(filePath)) {
            res.setHeader('Content-Type', 'text/html')
            res.end(fs.readFileSync(filePath, 'utf-8'))
            return
          }
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [serveProjectPages(), react(), tailwindcss()],
})

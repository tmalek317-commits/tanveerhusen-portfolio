import { spawn } from 'node:child_process'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** Runs the contact form email API (server.js) for as long as the dev server is up */
const contactApi = (): Plugin => ({
  name: 'contact-api',
  configureServer(server) {
    const api = spawn(process.execPath, ['server.js'], { cwd: server.config.root, stdio: 'inherit' })
    const stop = () => { api.kill() }
    server.httpServer?.once('close', stop)
    process.once('exit', stop)
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), contactApi()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  }
})

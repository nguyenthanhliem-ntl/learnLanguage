import { realpathSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Real casing of the project folder: on Windows a terminal opened at "d:\..." (lower-case drive) makes Vitest load
// its own modules twice ("Cannot read properties of undefined (reading 'config')")
const projectRoot = realpathSync.native(fileURLToPath(new URL('.', import.meta.url)))

export default defineConfig({
  plugins: [vue()],
  test: {
    root: projectRoot,
    include: ['src/**/*.test.js'],
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    // In dev, /api calls are proxied to the Spring Boot backend (change the port with API_TARGET if needed)
    proxy: {
      '/api': process.env.API_TARGET || 'http://localhost:8080',
    },
  },
})

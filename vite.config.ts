import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { fileURLToPath, URL } from 'node:url'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: {
      // API 代理 1
      '/api/v1': {
        target: process.env.VITE_API_V1_URL || 'http://localhost:18080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/v1/, ''),
      },
      // API 代理 2
      '/api/v2': {
        target: process.env.VITE_API_V2_URL || 'http://localhost:18081',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/v2/, ''),
      },
      // API 代理 3
      '/api/v3': {
        target: process.env.VITE_API_V3_URL || 'http://localhost:18082',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/v3/, ''),
      },
    },
  },
})

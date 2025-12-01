import { defineConfig } from 'vite'

export default defineConfig({
  base: '/let-me-take-a-look-app/',
  build: {
    outDir: 'dist',
    sourcemap: true
  },
  server: {
    port: 3000,
    open: true,
    host: true, // Enable network access
    // https: true // Uncomment to enable self-signed HTTPS (required for mobile camera)
    allowedHosts: true, // Allow all hosts (ngrok, etc.)
    proxy: {
      '/v1': {
        target: 'http://localhost:8000',
        changeOrigin: true
      },
      '/health': {
        target: 'http://localhost:8000',
        changeOrigin: true
      },
      '/stats': {
        target: 'http://localhost:8000',
        changeOrigin: true
      },
      '/warmup': {
        target: 'http://localhost:8000',
        changeOrigin: true
      }
    }
  }
})
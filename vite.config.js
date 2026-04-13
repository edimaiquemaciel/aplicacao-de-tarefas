// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000, // Alterar porta se necessário
    open: true, // Abrir navegador automaticamente
  },
  build: {
    outDir: 'dist',
    sourcemap: true, // Útil para debugging em produção
  }
})
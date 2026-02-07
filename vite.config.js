import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración básica de Vite para React
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // Puerto donde corre el frontend
    open: true  // Abre el navegador automáticamente
  }
})

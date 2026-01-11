import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 6969, // Change dev server port
  },
  preview: {
    port: 6969, // Change preview server port
  },
})

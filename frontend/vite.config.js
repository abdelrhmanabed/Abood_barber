import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Pure front-end site — no backend/API to proxy to.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
})

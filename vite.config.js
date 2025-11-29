import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
    optimizeDeps: {
    exclude: ["firebase", "firebase/app"]
  },
   build: {
    commonjsOptions: {
      exclude: ["firebase", "firebase/app"]
    }
  }
})

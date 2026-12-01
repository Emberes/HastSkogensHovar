import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { seoPlugin } from './build/seoPlugin'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoPlugin()],
})

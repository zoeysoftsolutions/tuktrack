import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite' // Import the plugin
import { fileURLToPath, URL } from 'url'

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(), // Add it here
  ],
  resolve: {
    alias: {
      // Maps the '@' symbol robustly to your absolute /src directory path
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
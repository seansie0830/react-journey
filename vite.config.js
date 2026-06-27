import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path' // Node.js built-in path utility

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    
  alias: {
       // Maps '@' to the absolute path of your 'src' folder
       '@': path.resolve(__dirname, './src'), 
     },
  }
})

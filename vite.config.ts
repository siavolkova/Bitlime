import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Relative base so the build works on GitHub Pages under /Bitlime/
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  // GitHub Pages serves the main branch /docs folder
  build: { outDir: 'docs', emptyOutDir: true },
})

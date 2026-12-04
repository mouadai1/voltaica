import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { serviceWorker } from './scripts/sw-plugin'

// base: './' keeps asset URLs relative so the same build works on
// GitHub Pages under /<repo>/, on a custom domain, and from file://
export default defineConfig({
  base: './',
  plugins: [react(), serviceWorker()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        // Libraries change rarely; splitting them out means a content
        // deploy does not force every visitor to re-download React and KaTeX.
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          katex: ['katex'],
        },
      },
    },
  },
})

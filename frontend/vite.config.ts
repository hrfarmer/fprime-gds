import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../src/fprime_gds/flask/static',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: 'js/[name]-[hash].js',
        chunkFileNames: 'js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith('.css')) {
            return 'css/[name]-[hash][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
  server: {
    proxy: {
      '/commands': 'http://localhost:5000',
      '/events': 'http://localhost:5000',
      '/channels': 'http://localhost:5000',
      '/dictionary': 'http://localhost:5000',
      '/upload': 'http://localhost:5000',
      '/download': 'http://localhost:5000',
      '/sequence': 'http://localhost:5000',
      '/stats': 'http://localhost:5000',
      '/logdata': 'http://localhost:5000',
      '/session': 'http://localhost:5000',
    },
  },
})

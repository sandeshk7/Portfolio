import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  build: {
    rollupOptions: {
      output: {
        // Libraries in their own files: they change far less often than the site, so returning
        // visitors keep them cached across updates. Three.js already gets its own file, loaded near the footer.
        manualChunks(id) {
          if (/node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react';
          if (/node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return 'motion';
        },
      },
    },
    // The Three.js file is large but loads on its own, only near the footer.
    chunkSizeWarningLimit: 600,
  },
});

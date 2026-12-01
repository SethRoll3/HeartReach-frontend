import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    'process.env': {}
  },
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-map': ['leaflet', 'react-leaflet', 'haversine-distance'],
          'vendor-motion': ['gsap', 'framer-motion', 'lenis'],
          'vendor-swiper': ['swiper'],
          'vendor-chat': ['socket.io-client'],
        },
      },
    },
  },
});

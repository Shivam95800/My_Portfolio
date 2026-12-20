import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base: './' ensures clean asset resolution on both Vercel and GitHub Pages.
// If deploying to a GitHub Pages project subpath, you can also set base: '/My_Portfolio/'.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['framer-motion', 'gsap'],
          particles: ['@tsparticles/react', '@tsparticles/slim'],
        },
      },
    },
  },
});

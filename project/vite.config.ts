import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Project site: https://jiyasingh18.github.io/AgriGuard/
// https://vitejs.dev/config/
export default defineConfig({
  base: '/AgriGuard/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});

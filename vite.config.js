import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Proxy opcional para contornar CORS da API EMEL durante dev
    proxy: {
      '/api/emel': {
        target: 'https://emel.city-platform.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/emel/, '/opendata'),
      },
    },
  },
});

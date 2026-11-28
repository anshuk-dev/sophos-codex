import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/src/data/suites/')) {
            const match = id.match(/\/src\/data\/suites\/([^/.]+)/);
            if (match) return `suite-${match[1]}`;
          }
          if (id.includes('/src/data/expansions/')) {
            const match = id.match(/\/src\/data\/expansions\/([^/]+)\//);
            if (match) return `expansion-${match[1]}`;
          }
          if (id.includes('node_modules')) return 'vendor';
        }
      }
    }
  }
});

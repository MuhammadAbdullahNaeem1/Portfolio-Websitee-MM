import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Three.js lives in a lazy-loaded chunk, so its size does not block first paint.
  build: { chunkSizeWarningLimit: 1000 },
});

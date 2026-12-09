import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative asset paths support both root hosting and project-site subpaths.
export default defineConfig({
  plugins: [react()],
  base: './',
});

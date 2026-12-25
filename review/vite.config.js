// Builds a review copy of the site: one clickable page to show a change before it goes live.
// Run it with: npm run review-copy
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  root: resolve('review'),
  base: './',
  publicDir: false,
  define: { __BUILD_YEAR__: new Date().getFullYear() },
  plugins: [
    react(),
    {
      // A plain deferred script also runs in a sandboxed frame, where module scripts are refused.
      name: 'classic-script',
      enforce: 'post',
      transformIndexHtml: (html) =>
        html.replace(/<script type="module" crossorigin/g, '<script defer').replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"'),
    },
  ],
  build: {
    outDir: resolve('review/dist'),
    emptyOutDir: true,
    modulePreload: false,
    assetsInlineLimit: (file) => file.endsWith('.woff2'),
    rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } },
  },
});

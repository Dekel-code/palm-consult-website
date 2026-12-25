// Builds one design as a standalone clickable preview: DESIGN=a npx vite build -c vite.preview.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

const design = process.env.DESIGN || 'a';

export default defineConfig({
  root: resolve('preview', design),
  base: './',
  publicDir: false,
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
    outDir: resolve('dist-preview', design),
    emptyOutDir: true,
    modulePreload: false,
    assetsInlineLimit: (file) => file.endsWith('.woff2'),
    rollupOptions: { output: { format: 'iife' } },
  },
});

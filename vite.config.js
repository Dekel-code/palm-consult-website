import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  define: { __BUILD_YEAR__: new Date().getFullYear() },
  build: {
    outDir: isSsrBuild ? 'build' : 'dist',
    copyPublicDir: !isSsrBuild,
  },
}));

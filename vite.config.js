import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  root: resolve(process.cwd()),
  server: { host: '0.0.0.0' },
  build: { outDir: resolve(process.cwd(), 'dist'), emptyOutDir: true },
});

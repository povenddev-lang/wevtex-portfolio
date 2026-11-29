import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(process.cwd(), 'index.html'),
        projects: resolve(process.cwd(), 'projects/index.html'),
        onlineStores: resolve(process.cwd(), 'projects/online-stores/index.html'),
        about: resolve(process.cwd(), 'about/index.html'),
        contact: resolve(process.cwd(), 'contact/index.html'),
      },
    },
  },
});

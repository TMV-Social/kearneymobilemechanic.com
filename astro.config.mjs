// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    server: {
      // Hallmark writes screenshots and a large compare.html here; watching
      // them runs the dev server out of memory.
      watch: { ignored: ['**/.hallmark/**', '**/.agents/**', '**/.claude/**'] },
    },
  },
});

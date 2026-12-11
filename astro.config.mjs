// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://kearneymobilemechanic.com',
  // The dev toolbar sits over the phone dock while previewing.
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
    server: {
      // Hallmark writes screenshots and a large compare.html here; watching
      // them runs the dev server out of memory.
      watch: { ignored: ['**/.hallmark/**', '**/.agents/**', '**/.claude/**'] },
    },
  },
});

// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://kearneymobilemechanic.com',
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: { ignored: ['**/.hallmark/**', '**/.agents/**', '**/.claude/**'] },
    },
  },
});

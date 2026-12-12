import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

export default defineConfig({
  site: 'https://vista.wtf',
  vite: {
    plugins: [tailwindcss()]
  },
  output: 'static',

  integrations: [react()],

  server: {
    host: '0.0.0.0'
  }
});

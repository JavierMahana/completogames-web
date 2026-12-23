import { defineConfig } from 'astro/config';

export default defineConfig({
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es', // Spanish lives at /, English at /en/
    routing: { prefixDefaultLocale: false },
  },
});

import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://javiermahana.github.io',
  base: '/completogames-web',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es', // Spanish lives at /, English at /en/
    routing: { prefixDefaultLocale: false },
  },
});

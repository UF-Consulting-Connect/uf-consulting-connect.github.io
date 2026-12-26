import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The deploy workflow passes the real web address (--site and --base), so
// GitHub Pages and custom domains both work without editing this file.
export default defineConfig({
  site: 'http://localhost:4321',
  trailingSlash: 'always',
  integrations: [sitemap()],
});

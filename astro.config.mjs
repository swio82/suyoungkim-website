// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  base: process.env.ASTRO_BASE || '/',
  trailingSlash: 'always',
  // Keep the layout styles with the HTML across GitHub Pages deployments.
  build: { inlineStylesheets: 'always' },
});

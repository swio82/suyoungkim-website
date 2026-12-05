// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://suyoungkim.co.kr',
  base: '/',
  trailingSlash: 'always',
  // Keep the layout styles with the HTML across GitHub Pages deployments.
  build: { inlineStylesheets: 'always' },
});

import { defineConfig } from 'astro/config';

// @astrojs/sitemap has a Windows-path bug in the versions compatible with Node 20.
// Add it back once Node is upgraded to 22+:
//   npm install @astrojs/sitemap
//   import sitemap from '@astrojs/sitemap';
//   integrations: [sitemap()]

export default defineConfig({
  site: 'https://mharris382.github.io',
  output: 'static',
  trailingSlash: 'always',
});

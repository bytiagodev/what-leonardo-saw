import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bytiagodev.github.io',
  base: '/what-leonardo-saw',
  output: 'static',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
});

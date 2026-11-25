import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
  // The stylesheet is small (6 KB): inlined, it no longer holds up the first paint (task 23).
  build: { inlineStylesheets: 'always' },
});

// @ts-check
import { defineConfig } from 'astro/config';
import dados from './src/data/site.json' with { type: 'json' };

export default defineConfig({
  site: dados.seo.url,
  build: { inlineStylesheets: 'always' },
  server: { port: 3400 },
});

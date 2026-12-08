import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://evals.carljings.top',
  output: 'static',
  build: { format: 'directory' }
});

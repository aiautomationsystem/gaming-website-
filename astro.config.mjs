import { defineConfig } from 'astro/config';
export default defineConfig({
  output: 'static',
  site: 'https://example.com', // TODO: replace with real domain once chosen
  trailingSlash: 'never',
  build: { format: 'file' }
});

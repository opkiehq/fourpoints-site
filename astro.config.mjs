// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://fourpointstravel.pro',
  // WordPress URLs end in a slash; keep them identical.
  trailingSlash: 'always',
  build: { format: 'directory' },
  outDir: './dist',
});

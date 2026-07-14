// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  output: 'static',

  // Used for absolute URLs in Open Graph tags and JSON-LD.
  // Update to the custom domain once one is connected in Cloudflare Pages.
  site: 'https://lisgrey-house.pages.dev',

  adapter: cloudflare(),
});
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://fghtech.com',
  // GitHub Pages serves folders, so every page is a folder with an index.html.
  trailingSlash: 'always',
  // Scoped styles carry an attribute; scripts/check.mjs uses it to see that no brand leaks into another.
  scopedStyleStrategy: 'attribute',
  integrations: [sitemap({ filter: (page) => !/\/(policies|grinstant)\//.test(page) })],
})

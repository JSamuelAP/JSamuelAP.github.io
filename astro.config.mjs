// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://jsamuelap.github.io',
  security: { csp: true },
  markdown: {
    syntaxHighlight: false,
  },
  fonts: [
    {
      name: 'Onest',
      cssVariable: '--font-onest',
      provider: fontProviders.fontsource(),
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [icon()],
});

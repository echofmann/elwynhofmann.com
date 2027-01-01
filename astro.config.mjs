// Astro configuration for elwynhofmann.com
// Docs: https://docs.astro.build/en/reference/configuration-reference/
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://elwynhofmann.com',
  // Every page is plain HTML generated at build time (no server needed),
  // which is what GitHub Pages hosts.
  output: 'static',
  trailingSlash: 'ignore',

  // Old Adobe Portfolio addresses keep working: Astro writes a tiny page at
  // each old path that forwards visitors (and search engines) to the new one.
  redirects: {
    '/spa-myvatn': '/work/spa-myvatn',
    '/autopia-an-interstate-highway-museum': '/work/autopia',
    '/copy-of-autopia-an-interstate-highway-museum': '/work/234-west-13th-street',
    '/oil-and-gas-nature-school': '/work',
    '/acadiana-nature-retreat': '/work',
    '/personal-work': '/work',
    '/photography': '/work',
    '/other-creative-endeavors': '/work',
    '/axp-tracker': '/work',
    '/essays': '/work',
    '/sketches': 'https://elwynh.com',
    '/art': 'https://elwynh.com',
  },
});

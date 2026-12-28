import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { adiantaScripts } from './src/lib/adianta-scripts.mjs';

// Endereços do site antigo: os hobbies viraram a parte do café. Os de projeto continuam os mesmos.
const redirects = Object.fromEntries([
  ...['', '/arte', '/fotografia', '/cozinha', '/leitura', '/musica', '/voluntariado'].map((r) => [`/hobbies${r}`, '/#cafe']),
  ...['', '/art', '/photography', '/cooking', '/reading', '/music', '/volunteering'].map((r) => [`/en/hobbies${r}`, '/en/#cafe']),
]);
// só no computador: endereços de teste antigos
if (process.argv.includes('dev')) Object.assign(redirects, { '/novo': '/', '/novo/roteiro': '/', '/en/novo/roteiro': '/en/' });

export default defineConfig({
  redirects,
  site: 'https://ribasgiovanna.github.io',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap(), adiantaScripts()],
});
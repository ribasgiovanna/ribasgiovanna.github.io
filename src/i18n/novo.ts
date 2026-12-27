// Idiomas do site: português em /, inglês em /en, com as mesmas páginas e os mesmos componentes.
// Os textos ficam em pares, no lugar em que aparecem: tx('português', 'English'). Mudou um, mude o outro.
import type { Lang } from './ui';

export const novo = (locale?: string) => {
  const lang: Lang = locale === 'en' ? 'en' : 'pt';
  return {
    lang,
    tx: <T>(pt: T, en: T): T => (lang === 'en' ? en : pt),
    home: lang === 'en' ? '/en/' : '/',
    project: (slug: string) => projectPath(lang, slug),
  };
};

export const projectPath = (lang: Lang, slug: string) => (lang === 'en' ? `/en/projects/${slug}/` : `/projetos/${slug}/`);

/** O endereço da mesma página no outro idioma. */
export const otherPath = (path: string) =>
  path.startsWith('/en/')
    ? path.slice(3).replace(/\/projects\//, '/projetos/')
    : `/en${path}`.replace(/\/projetos\//, '/projects/');

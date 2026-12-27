// As páginas de projeto de cada idioma (/projetos/<slug> e /en/projects/<slug>).
import { takeData } from './takes-data';
import { stories } from './project-stories';
import type { Lang } from '../i18n/ui';

export async function projectPages(lang: Lang) {
  const { projects } = await takeData(lang);
  const withPage = projects.filter((p) => p.href && stories[p.slug]);
  return withPage.map((p, i) => ({
    params: { slug: p.slug },
    props: { p, next: i < withPage.length - 1 ? withPage[i + 1] : undefined },
  }));
}

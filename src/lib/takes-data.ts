// Data for the home page, gathered from the content files.
// Nothing is written here, only gathered.
import { existsSync } from 'node:fs';
import { getProjects, hasPage, slugOf } from './projects';
import { links } from '../data/profile';
import { stories } from './project-stories';
import { projectPath } from '../i18n/novo';
import type { Lang } from '../i18n/ui';

export async function takeData(lang: Lang = 'pt') {
  const projects = (await getProjects(lang))
    .filter((p) => p.data.featured && p.data.image)
    .map((p) => ({
      title: stories[slugOf(p)]?.title ?? p.data.title,
      kind: p.data.kind,
      image: p.data.image as string,
      alt: p.data.imageAlt ?? p.data.title,
      slug: slugOf(p),
      href: hasPage(p) ? projectPath(lang, slugOf(p)) : undefined,
      // clipe curto e mudo que toca no hover (public/media/<slug>/preview.mp4, quando existe)
      clip: [...(lang === 'en' ? [`/media/${slugOf(p)}/en/preview.mp4`] : []), `/media/${slugOf(p)}/preview.mp4`].filter((f) => existsSync(`public${f}`)).map((f) => `${f}?v=3`)[0],
      fit: p.data.imageFit ?? 'cover',
      pos: p.data.imagePosition ?? 'center',
      order: p.data.order,
      status: p.data.status,
      links: p.data.links,
    }))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  return { projects, links };
}

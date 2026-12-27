import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Project = CollectionEntry<'projects'>;

export const slugOf = (p: Project) => p.id.split('/').pop() as string;

export async function getProjects(lang: Lang): Promise<Project[]> {
  const all = await getCollection('projects', (e) => e.id.startsWith(`${lang}/`) && !e.data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}

// Only featured projects get their own page.
export const hasPage = (p: Project) => p.data.featured;

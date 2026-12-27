import { describe, expect, it } from 'vitest';
import { novo, otherPath, projectPath } from '../src/i18n/novo';
import { stories, storiesOf } from '../src/lib/project-stories';

describe('idiomas do site', () => {
  it('leva à mesma página no outro idioma, ida e volta', () => {
    for (const p of ['/', '/projetos/mkpause/']) {
      expect(otherPath(p).startsWith('/en/')).toBe(true);
      expect(otherPath(otherPath(p))).toBe(p);
    }
    expect(otherPath(projectPath('pt', 'cobot'))).toBe(projectPath('en', 'cobot'));
  });
  it('sem idioma definido, usa português', () => {
    expect(novo(undefined).tx('oi', 'hi')).toBe('oi');
    expect(novo('en').tx('oi', 'hi')).toBe('hi');
  });
  it('todo projeto tem os mesmos capítulos, listas e vídeos nos dois idiomas', () => {
    const en = storiesOf('en');
    for (const [slug, s] of Object.entries(stories)) {
      const shape = (x: typeof s) => x.chapters.map((c) => [c.p?.length ?? 0, c.list?.length ?? 0, !!c.reel, c.video?.src ?? '']);
      expect(shape(en[slug]), slug).toEqual(shape(s));
      expect(en[slug].hook, slug).not.toBe(s.hook);
      expect(en[slug].hero, slug).toBe(s.hero);
      expect(!!en[slug].close, slug).toBe(!!s.close);
      expect(en[slug].reel?.map((r) => r.src), slug).toEqual(s.reel?.map((r) => r.src));
    }
  });
});

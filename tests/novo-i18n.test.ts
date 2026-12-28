import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { novo, otherPath, projectPath } from '../src/i18n/novo';
import { stories, storiesOf, phoneOf, phonePoster } from '../src/lib/project-stories';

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
    const same = (src?: string) => src?.replace('/en/', '/').replace('/demo.mp4', '/preview.mp4'); // vídeo em inglês: mesmo nome, na pasta en/
    for (const [slug, s] of Object.entries(stories)) {
      const shape = (x: typeof s) => x.chapters.map((c) => [c.p?.length ?? 0, c.list?.length ?? 0, !!c.reel, same(c.video?.src) ?? '']);
      expect(shape(en[slug]), slug).toEqual(shape(s));
      expect(en[slug].hook, slug).not.toBe(s.hook);
      expect(same(en[slug].hero), slug).toBe(same(s.hero));
      expect(!!en[slug].close, slug).toBe(!!s.close);
      expect(en[slug].reel?.map((r) => same(r.src)), slug).toEqual(s.reel?.map((r) => r.src));
      for (const f of [en[slug].hero, ...(en[slug].reel ?? []).flatMap((r) => [r.src, r.poster]), ...en[slug].chapters.map((c) => c.video?.src)]) if (f) expect(existsSync(`public${f.split('?')[0]}`), f).toBe(true);
    }
  });
  it('no celular, toda demonstração tem vídeo e imagem próprios', () => {
    for (const lang of ['pt', 'en'] as const) for (const [slug, s] of Object.entries(storiesOf(lang))) {
      const files = [...(s.hero ? [phoneOf(s.hero), phonePoster(s.hero)] : []), ...(s.reel ?? []).flatMap((r) => [phoneOf(r.src), phoneOf(r.poster)])];
      for (const f of files) { expect(f, slug).toMatch(/-m\.(mp4|webp)/); expect(existsSync(`public${f.split('?')[0]}`), f).toBe(true); }
    }
  });
  it('vídeo com narração tem a mesma legenda, nos mesmos tempos, nas duas línguas', () => {
    const cues = (lang: 'pt' | 'en') => {
      const v = storiesOf(lang)['amostra-47'].chapters.find((c) => c.video)!.video!.voice!;
      return [...readFileSync(`public${v}`, 'utf8').matchAll(/^(\S+ --> \S+)\r?\n(.+)$/gm)].map((m) => ({ at: m[1], text: m[2] }));
    };
    const pt = cues('pt'), en = cues('en');
    expect(pt.length).toBeGreaterThan(20);
    expect(en.map((c) => c.at)).toEqual(pt.map((c) => c.at));
    expect(en[0].text).not.toBe(pt[0].text);
  });
  it('em inglês, as demonstrações usam telas e comandos em inglês', () => {
    for (const [slug, s] of Object.entries(storiesOf('en'))) {
      const videos = [s.hero, ...(s.reel ?? []).map((r) => r.src), ...s.chapters.map((c) => c.video?.src)].filter(Boolean);
      for (const v of videos) expect(v, slug).toContain('/en/');
      if (s.hero) expect(existsSync(`public/media/${slug}/en/preview-m.mp4`), slug).toBe(true);
      expect(JSON.stringify(s), slug).not.toContain('/evento');
    }
  });
});

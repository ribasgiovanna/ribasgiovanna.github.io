// Depois do build, cada página avisa ao navegador todos os scripts de que vai precisar (modulepreload).
// Sem isso ele descobre um por vez, em cascata, e a conexão lenta do celular paga cada ida e volta.
// Todos com prioridade baixa: a fonte dos títulos e a imagem da abertura passam na frente.
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join, posix } from 'node:path';

const IMPORT = /(?:^|[;}\s])(?:import|export)\s*(?:[\w*{}\s,$]+?\s*from\s*)?["'](\.{1,2}\/[^"']+\.js)["']/g;

/** Scripts importados de forma estática por um arquivo, com o caminho a partir da raiz do site. */
export const staticImports = (code, from) => [...code.matchAll(IMPORT)].map((m) => posix.join(posix.dirname(from), m[1]));

/** Guarda os scripts do corpo da página: quem os coloca de volta é o script `data-segura` da própria página, depois da primeira pintura. */
export const holdScripts = (html) => {
  const at = html.indexOf('<body');
  const mods = [];
  const body = html.slice(at).replace(/<script type="module"[^>]* src="([^"]+)"[^>]*><\/script>/g, (_, src) => { mods.push(src); return `<script type="text/plain" data-mod="${src}"></script>`; });
  // eles continuam sendo baixados desde o começo
  return html.slice(0, at).replace('</head>', `${mods.map((f) => `<link rel="modulepreload" fetchpriority="low" href="${f}">`).join('')}</head>`) + body;
};

export const adiantaScripts = () => ({
  name: 'adianta-scripts',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir), seen = new Map();
      const deps = async (f) => {
        if (!seen.has(f)) seen.set(f, staticImports(await readFile(join(root, f), 'utf8').catch(() => ''), f));
        return seen.get(f);
      };
      for (const page of (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'))) {
        const html = await readFile(join(root, page), 'utf8');
        const entries = [...html.matchAll(/<script type="module" src="([^"]+)"/g)].map((m) => m[1]);
        const all = new Set(), queue = [...entries];
        while (queue.length) for (const d of await deps(queue.pop())) if (!all.has(d) && !entries.includes(d)) { all.add(d); queue.push(d); }
        const links = [...all].map((f) => `<link rel="modulepreload" fetchpriority="low" href="${f}">`).join('');
        const out = html.replace('</head>', `${links}</head>`).replaceAll('<script type="module" src=', '<script type="module" fetchpriority="low" src=');
        if (out !== html) await writeFile(join(root, page), html.includes(' data-segura>') ? holdScripts(out) : out);
      }
    },
  },
});

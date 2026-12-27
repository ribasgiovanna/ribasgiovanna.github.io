# Portfólio de Giovanna Reis

Site pessoal de **Giovanna Reis**, engenheira de software: automação, inteligência artificial aplicada e sistemas internos. Conta projetos, experiência, ferramentas e um pouco da vida fora do código, com uma caneca de café como fio condutor.

É um site estático, em português (`/`) e inglês (`/en/`), sem framework de interface.

## Tecnologias

- [Astro](https://astro.build) e TypeScript
- [GSAP](https://gsap.com) e [Lenis](https://lenis.darkroom.engineering) nas animações e na rolagem
- [matter.js](https://brm.io/matter-js/) na física das ferramentas dentro da caneca
- WebGL no céu, que muda conforme a hora de quem visita, e na galeria de arte
- Vitest nos testes

## Rodar no computador

Requer Node 22.23.4 ou mais novo.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera o site em dist/
npm run check    # tipos
npm test         # testes
```

## Onde fica cada coisa

| Caminho | O que é |
|---|---|
| `src/pages/index.astro` | A página inicial, com todas as seções. `src/pages/en/` reaproveita as mesmas páginas em inglês |
| `src/pages/projetos/[slug].astro` | As páginas de projeto |
| `src/components/novo/` | As cenas e as peças da interface |
| `src/content/projects/pt` e `en` | A ficha de cada projeto, um arquivo por idioma |
| `src/lib/project-stories.ts` e `project-stories.en.ts` | O texto das páginas de projeto |
| `src/data/` | Experiência, ferramentas, hobbies e links |
| `src/styles/novo.css` | Cores, tipografia, sombras, cantos e movimento |
| `public/` | Imagens e vídeos |
| `tests/` | Testes de contraste, estilos, idiomas e comportamento |

## Idiomas

Os textos ficam em pares, no lugar em que aparecem: `tx('português', 'English')`. Ao mudar um, mude o outro. A troca de idioma mantém a pessoa no mesmo ponto da página.

## Acessibilidade

- Tamanho do texto, alto contraste e movimento reduzido ficam no painel de acessibilidade, na barra do topo.
- A preferência do sistema por menos movimento também é respeitada.
- O som pode ser desligado na mesma barra.
- Na versão em português, o mesmo painel liga a tradução para Libras, com o VLibras.

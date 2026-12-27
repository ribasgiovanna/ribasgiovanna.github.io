// Skills and stacks, grouped.
import type { Lang } from '../i18n/ui';

export interface SkillFolder { label: string; items: string[] }

export const skillsCopy: Record<Lang, { title: string; hint: string; folders: SkillFolder[] }> = {
  pt: {
    title: 'Ferramentas',
    hint: 'itens',
    folders: [
      { label: 'IA & automação', items: ['RAG', 'LangGraph', 'Claude API', 'Codex', 'Playwright', 'pandas'] },
      { label: 'Linguagens', items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'PHP', 'HTML e CSS'] },
      { label: 'Web & back-end', items: ['Next.js', 'React', 'Django', 'APIs REST', 'Webhooks'] },
      { label: 'Infra & qualidade', items: ['PostgreSQL', 'Docker', 'GitHub Actions'] },
      { label: 'Habilidades', items: ['Levantamento de requisitos', 'Validação com usuários', 'Liderança de equipe', 'Acessibilidade'] },
    ],
  },
  en: {
    title: 'Toolbox',
    hint: 'items',
    folders: [
      { label: 'AI & automation', items: ['RAG', 'LangGraph', 'Claude API', 'Codex', 'Playwright', 'pandas'] },
      { label: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'PHP', 'HTML & CSS'] },
      { label: 'Web & back end', items: ['Next.js', 'React', 'Django', 'REST APIs', 'Webhooks'] },
      { label: 'Infra & quality', items: ['PostgreSQL', 'Docker', 'GitHub Actions'] },
      { label: 'Skills', items: ['Requirements gathering', 'Validating with users', 'Team leadership', 'Accessibility'] },
    ],
  },
};

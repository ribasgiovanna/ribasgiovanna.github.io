import type { Lang } from '../i18n/ui';

// Employer work is described at competence level only.

export const links = {
  github: 'https://github.com/ribasgiovanna',
  linkedin: 'https://www.linkedin.com/in/giovannaribasdosreis/',
  behance: 'https://www.behance.net/ribestudio',
  email: 'giovannareis07@gmail.com',
};

export interface Role {
  title: string;
  org: string;
  period?: string;
  intro?: string;
  bullets: string[];
}

export const experience: Record<Lang, { dev: Role[]; leadership: Role[] }> = {
  pt: {
    dev: [
      {
        title: 'Desenvolvedora iOS',
        org: 'Apple Developer Academy',
        period: 'início em mar. 2027',
        intro: 'Formação em desenvolvimento de software para o ecossistema Apple.',
        bullets: [],
      },
      {
        title: 'Desenvolvedora de Software',
        org: 'Condo Consult',
        period: 'abr. 2026 – atual',
        bullets: [
          'Automatizei o processamento de rateios condominiais, antes feito à mão, com validação dos dados para evitar erros.',
          'Desenvolvi um assistente com IA (RAG) que responde às perguntas da equipe sobre documentos internos.',
          'Criei relatórios gerenciais gerados automaticamente com IA, no lugar da consolidação manual de informações.',
        ],
      },
      {
        title: 'Desenvolvedora Full Stack',
        org: 'Azevedo e Surkamp',
        period: 'jul. 2026 – atual',
        bullets: [
          'Automatizei rotinas administrativas recorrentes, como lembretes e mensagens enviadas pelo sistema.',
          'Integrei o sistema a outras aplicações, reunindo numa só tela informações que antes ficavam espalhadas.',
          'Conduzo reuniões com os usuários para levantar requisitos, priorizar demandas e validar entregas.',
        ],
      },
    ],
    leadership: [
      {
        title: 'Coordenadora de Eventos',
        org: 'Diretoria da Mulher · DCE PUCPR',
        period: 'mar. – out. 2026',
        intro: 'Planejei eventos sobre inclusão feminina, da programação à logística, incluindo palestrantes e expositoras.',
        bullets: [],
      },
      {
        title: 'Fundadora e Presidente',
        org: 'Coffee & Code · PUCPR',
        period: 'set. 2026 – atual',
        intro:
          'Fundei e presido o Coffee & Code, clube de tecnologia da PUCPR aberto a qualquer pessoa com interesse na área. Como fundadora e presidente, também respondo pela direção executiva do clube: estrutura, equipe e cargos, trilha de aprendizagem e qualidade de tudo o que é publicado.',
        bullets: [],
      },
      {
        title: 'Coordenadora do Campus Curitiba',
        org: 'Diretoria da Mulher · DCE PUCPR',
        period: 'out. 2026 – atual',
        intro:
          'Lidero a equipe da Diretoria no campus Curitiba, com projetos e eventos que dão voz, espaço e oportunidades a mulheres na universidade.',
        bullets: [],
      },
    ],
  },
  en: {
    dev: [
      {
        title: 'iOS Developer',
        org: 'Apple Developer Academy',
        period: 'Starting Mar 2027',
        intro: 'A program in software development for the Apple ecosystem.',
        bullets: [],
      },
      {
        title: 'Software Developer',
        org: 'Condo Consult',
        period: 'Apr 2026 – present',
        bullets: [
          'I automated condominium fee-splitting, which used to be done by hand, adding data validation to prevent errors.',
          'I built an AI assistant (RAG) that answers the team’s questions about internal documents.',
          'I created management reports generated automatically with AI, replacing the manual compilation of information.',
        ],
      },
      {
        title: 'Full Stack Developer',
        org: 'Azevedo e Surkamp',
        period: 'Jul 2026 – present',
        bullets: [
          'I automated recurring administrative routines, such as reminders and messages sent by the system.',
          'I integrated the system with other applications, bringing information that used to be scattered into a single screen.',
          'I run meetings with users to gather requirements, prioritize requests and validate deliverables.',
        ],
      },
    ],
    leadership: [
      {
        title: 'Events Coordinator',
        org: 'Women’s Directorate · PUCPR Student Union',
        period: 'Mar – Oct 2026',
        intro: 'I planned events on women’s inclusion, from programming to logistics, including speakers and exhibitors.',
        bullets: [],
      },
      {
        title: 'Founder & President',
        org: 'Coffee & Code · PUCPR',
        period: 'Sep 2026 – present',
        intro:
          'I founded and lead Coffee & Code, a tech club at PUCPR open to anyone interested in the field. As founder and president, I also lead the club’s executive direction: its structure, team and roles, learning track, and the quality of everything we publish.',
        bullets: [],
      },
      {
        title: 'Campus Coordinator, Curitiba',
        org: 'Women’s Directorate · PUCPR Student Union',
        period: 'Oct 2026 – present',
        intro:
          'I lead the Directorate’s team on the Curitiba campus, with projects and events that give women a voice, space and opportunities at the university.',
        bullets: [],
      },
    ],
  },
};

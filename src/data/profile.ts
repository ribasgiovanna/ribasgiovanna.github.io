import type { Lang } from '../i18n/ui';

// Employer work is described at competence level only.

export const links = {
  github: 'https://github.com/ribasgiovanna',
  linkedin: 'https://www.linkedin.com/in/giovannaribasdosreis/',
  behance: 'https://www.behance.net/ribestudio',
  email: 'ribasgiovanna@outlook.com',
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
        period: 'dez. 2026 – atual',
        intro: 'Desenvolvo os sistemas internos de uma garantidora de condomínios, do levantamento de necessidades à implantação e ao suporte.',
        bullets: [],
      },
      {
        title: 'Estagiária de Desenvolvimento de Software',
        org: 'Condo Consult',
        period: 'abr. – nov. 2026',
        bullets: [
          'Automatizei os rateios condominiais, antes feitos à mão, a emissão de notas fiscais, a organização de arquivos e o acompanhamento de pendências.',
          'Desenvolvi um assistente com IA que responde com base nos documentos internos (RAG), relatórios gerenciais com IA e painéis financeiros.',
          'Reestruturei o sistema interno de chamados, do front-end ao back-end, com triagem, prazos e retorno de quem usa.',
          'Escrevi testes automatizados e cuidei da implantação e do monitoramento, com alertas automáticos.',
        ],
      },
      {
        title: 'Desenvolvedora Full Stack',
        org: 'Azevedo e Surkamp',
        period: 'freelance, jul. 2026 – atual',
        intro: 'Desenvolvo o sistema interno de um escritório de advocacia, do front-end ao back-end, lado a lado com quem usa no dia a dia.',
        bullets: [
          'Automatizei rotinas administrativas, como lembretes e mensagens, e reuni numa só tela informações que antes ficavam espalhadas.',
          'Desenvolvi a consulta a documentos do escritório com IA (RAG).',
          'Criei o controle de acesso por perfil, padronizei o visual das telas e montei uma central de ajuda.',
          'Conduzo reuniões com os usuários para levantar requisitos, priorizar demandas e validar entregas.',
        ],
      },
    ],
    leadership: [
      {
        title: 'Coordenadora de Eventos',
        org: 'Diretoria da Mulher · DCE PUCPR',
        period: 'mar. – out. 2026',
        bullets: [
          'Idealizei e organizei eventos sobre temas como independência financeira, violência contra a mulher e consciência negra.',
          'Cuidei de cada um do começo ao fim: tema, programação, palestrantes, expositoras, parcerias e logística.',
        ],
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
        bullets: ['Conduzo o planejamento das iniciativas e articulo ações com outras diretorias estudantis e setores da PUCPR.'],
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
        period: 'Dec 2026 – present',
        intro: 'I build the internal systems of a condominium guarantee company, from gathering requirements to deployment and support.',
        bullets: [],
      },
      {
        title: 'Software Development Intern',
        org: 'Condo Consult',
        period: 'Apr – Nov 2026',
        bullets: [
          'I automated condominium fee-splitting, which used to be done by hand, invoicing, file organization and the tracking of pending documents.',
          'I built an AI assistant that answers from internal documents (RAG), AI-generated management reports and financial dashboards.',
          'I restructured the internal ticket system, front end and back end, with triage, deadlines and user follow-up.',
          'I wrote automated tests and handled deployment and monitoring, with automatic alerts.',
        ],
      },
      {
        title: 'Full Stack Developer',
        org: 'Azevedo e Surkamp',
        period: 'Freelance, Jul 2026 – present',
        intro: 'I build a law firm’s internal system, front end and back end, side by side with the people who use it every day.',
        bullets: [
          'I automated administrative routines, such as reminders and messages, and brought information that used to be scattered into a single screen.',
          'I built AI-powered search over the firm’s documents (RAG).',
          'I created role-based access, made the screens visually consistent and set up a help center.',
          'I run meetings with users to gather requirements, prioritize requests and validate deliverables.',
        ],
      },
    ],
    leadership: [
      {
        title: 'Events Coordinator',
        org: 'Women’s Directorate · PUCPR Student Union',
        period: 'Mar – Oct 2026',
        bullets: [
          'I conceived and organized events on topics such as financial independence, violence against women and Black awareness.',
          'I took care of each one from start to finish: theme, program, speakers, exhibitors, partnerships and logistics.',
        ],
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
        bullets: ['I lead the planning of our initiatives and coordinate joint actions with other student directorates and PUCPR departments.'],
      },
    ],
  },
};

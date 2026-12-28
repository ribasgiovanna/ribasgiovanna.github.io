// Textos das páginas de projeto (/projetos/<slug>).

import type { Lang } from '../i18n/ui';
import { storiesEn, type Facts } from './project-stories.en';

export interface Story {
  hook: string;
  facts: Facts; // equipe e tecnologias, logo depois da imagem do topo
  original?: 'pt'; // projeto feito em português, com as telas traduzidas só para a demonstração
  title?: string; // nome exibido, quando difere do conteúdo
  hero?: string; // vídeo do topo (gravação do projeto funcionando, mudo)
  from?: number; // segundo em que o vídeo começa (pula a tela em branco)
  focus?: string; // object-position quando a moldura corta o vídeo
  focusM?: string; // o mesmo, no palco do celular (padrão: o topo da tela)
  reel?: { label: string; src: string; poster: string }[]; // vídeos do produto em abas, no lugar da galeria
  diagram?: 'cobot'; // animação no lugar da imagem do topo
  chapters: { t: string; p?: string[]; list?: string[]; reel?: true; video?: { src: string; poster: string; alt: string; voice?: string } }[]; // reel/video: mídia logo depois do capítulo
  close?: string;
  repo?: { label: string; url: string };
  post?: { label: string; url: string };
}

export const stories: Record<string, Story> = {
  adversia: {
    facts: { team: 'Equipe de cinco pessoas', stack: ['Python', 'JavaScript', 'HTML e CSS', 'API do Claude', 'Claude Code', 'Canva', 'Vercel'] },
    hook: 'E se desse para ouvir o advogado da outra parte antes da audiência?',
    hero: '/media/adversia/demo.mp4?v=3',
    from: 3,
    chapters: [
      { t: 'A tese tem um ponto cego', p: ['Quem constrói uma tese enxerga os pontos fortes e subestima os fracos. A data que não bate, a alegação sem prova, a pergunta inesperada: tudo isso costuma aparecer tarde demais, na audiência.'] },
      { t: 'A IA joga do outro lado', p: ['O advogado envia os documentos e escreve o que pretende defender. A AdversIA lê tudo como a parte contrária e devolve os pontos vulneráveis, um plano de provas e uma simulação de audiência.'] },
      { t: 'Uma IA que precisa provar o que diz', p: ['Num processo de família, uma citação inventada pode prejudicar uma pessoa real. Por isso, todo trecho que a IA cita é procurado no documento enviado, e o relatório mostra se ele foi encontrado. Lei, artigo ou decisão que não esteja no material do caso não entra; quando falta base, o sistema diz.'] },
      { t: 'Minha parte', p: ['O projeto foi construído em equipe, com a ajuda de todos. Fiquei responsável por centralizar o desenvolvimento, do back-end ao front-end, usando o Claude Code. Também publiquei a versão de demonstração, com 32 casos fictícios que qualquer pessoa testa sem cadastro, e redesenhei a interface.'] },
      { t: 'O que ainda fica de fora', p: ['Por enquanto ela cobre só Direito de Família, não lê documento escaneado e não consulta leis nem decisões fora do material enviado. O próximo passo é testar com advogados e com pessoas que usam Libras e leitor de tela.'] },
    ],
    close: 'Fazer o modelo responder foi a parte rápida. O trabalho de verdade foi decidir quando não acreditar nele.',
  },
  mkpause: {
    facts: { team: 'Equipe de cinco pessoas', stack: ['React', 'TypeScript', 'Vite', 'Laravel', 'PostgreSQL', 'Python'] },
    hook: 'Ninguém deveria passar por um momento difícil na escola sem ter onde pausar.',
    hero: '/media/mkpause/preview.mp4?v=3',
    reel: [
      { label: 'Estudante', src: '/media/mkpause/estudante.mp4', poster: '/media/mkpause/estudante.webp' },
      { label: 'Níveis de apoio', src: '/media/mkpause/niveis.mp4', poster: '/media/mkpause/niveis.webp' },
      { label: 'Professor', src: '/media/mkpause/professor.mp4', poster: '/media/mkpause/professor.webp' },
      { label: 'Psicólogo clínico', src: '/media/mkpause/psicologo-clinico.mp4', poster: '/media/mkpause/psicologo-clinico.webp' },
      { label: 'Administração', src: '/media/mkpause/administracao.mp4', poster: '/media/mkpause/administracao.webp' },
    ],
    chapters: [
      { t: 'O aperto chega no meio da aula', p: ['Antes da prova, depois de um conflito, no meio da explicação. O estudante não tem onde pausar, e quem poderia ajudar só fica sabendo depois.'] },
      { t: 'Uma pausa em três passos', p: ['Dizer como está, fazer uma atividade curta (respiração guiada, um jogo ou um vídeo) e dizer como ficou depois. E escolher quanto apoio quer:'], list: [
        '“Quero fazer uma pausa”: a plataforma sugere uma atividade, sem avisar ninguém.',
        '“Preciso sair da sala”: o professor recebe um aviso, que termina quando o estudante volta.',
        '“Não estou bem”: professor e psicólogo escolar são alertados juntos, e o alerta não pode ser cancelado.',
      ] },
      { t: 'Cada um vê só o que precisa', reel: true, p: ['Professores e psicólogos recebem alertas e registram observações. Psicólogos clínicos acompanham o humor antes e depois das pausas. A administração vê indicadores sempre agregados, sem expor ninguém.'] },
      { t: 'Minha parte', list: [
        'Prototipei as telas e criei a interface web em React, TypeScript e Vite, juntando back-end e interface na mesma base.',
        'Cadastro e vínculo por códigos de acesso, convite ao responsável e notificações por e-mail.',
        'Dashboard clínico integrado à API e indicadores da administração.',
        'A adaptação para a web do jogo PianoPause, criado por uma colega da equipe, e as correções do MVP: níveis, alertas, vídeos, som e escolas.',
      ] },
      { t: 'Para qualquer estudante', p: ['Mouse, teclado, toque ou leitor de tela. VLibras para Libras, uma respiração com menos movimento e testes com axe-core para a acessibilidade não se perder a cada mudança.'] },
      { t: 'Apoio, não tratamento', p: ['O MKpause não faz diagnóstico, não substitui profissionais e não é serviço de emergência.'] },
    ],
  },
  cobot: {
    facts: { team: 'Projeto individual', stack: ['Python', 'discord.py', 'SQLite', 'systemd', 'Oracle Cloud'] },
    hook: 'Um comando no Discord, e o resto o bot resolve sozinho.',
    diagram: 'cobot',
    chapters: [
      { t: 'O fórum vivia cheio de evento vencido', p: ['O Coffee & Code divulga eventos de tecnologia no Discord. Cada post pedia várias etapas manuais, e os encerrados ficavam lá, confundindo quem chegava.'] },
      { t: 'Publica, marca e se apaga', list: [
        '/evento criar: título, datas, local, link, tipo, modalidade, valor, tema e imagem de uma vez.',
        'As tags do fórum saem dessas informações; se faltar alguma, o bot avisa em vez de quebrar.',
        'A cada 30 segundos ele confere os prazos. Inscrições encerradas, post fora do ar.',
      ] },
      { t: 'Um serviço de verdade', p: ['VM Linux na Oracle Cloud, camada gratuita. Serviço do systemd que sobe com a máquina e volta sozinho se cair. SQLite fora do Git de propósito, para teste nunca sobrescrever produção.'] },
      { t: 'Minha parte', p: ['Fiz o projeto inteiro: comandos, banco de dados, hospedagem e documentação. Cinco etapas manuais viraram um comando, e num teste de queda forçada o bot voltou sozinho em cerca de 14 segundos.'] },
      { t: 'O plano B ensinou mais', p: ['A primeira hospedagem não tinha vaga no plano gratuito. A VM própria deu mais trabalho e me ensinou logs, reinício automático, publicação de versões e um manual para o clube manter o bot.'] },
    ],
    close: 'Hoje o fórum só mostra oportunidades abertas, e a equipe cuida do que importa: a comunidade.',
    repo: { label: 'Documentação no GitHub', url: 'https://github.com/ribasgiovanna/cobot' },
  },
  'acessa-mais': {
    facts: { team: 'Projeto individual', stack: ['HTML', 'CSS', 'JavaScript', 'VLibras'] },
    hook: 'Acessibilidade na rua, na tela, na sala de aula e no trabalho, num lugar só.',
    hero: '/media/acessa-mais/demo.mp4?v=3',
    focus: '0 50%',
    chapters: [
      { t: 'O que é', p: ['Um site que junta informação sobre acessibilidade na cidade, na internet, na educação e no trabalho, mais uma página de ferramentas.'] },
      { t: 'Do zero ao ar', p: ['Pesquisei o conteúdo, escrevi os textos e construí o site inteiro em HTML, CSS e JavaScript, com o VLibras integrado.'] },
      { t: 'Uma tradução que pode errar', p: ['O VLibras traduz o texto para Libras automaticamente e nem sempre acerta. Num site sobre acessibilidade, uma tradução errada pesa mais. Deixar de fora também tinha um custo: quem prefere ler em Libras ficaria só com o português.', 'Decidi manter o VLibras e avisar, na página de Ferramentas, que a tradução é automática e pode ter erros.'] },
    ],
  },
  datasus: {
    facts: { team: 'Equipe de seis pessoas', stack: ['Python', 'Selenium', 'pandas', 'BeautifulSoup', 'Streamlit'] },
    title: 'Bloody Mary',
    hero: '/media/datasus/preview.mp4?v=3',
    focus: '0 50%',
    hook: 'Um robô que encara o TabNet, sistema de dados do SUS, para ninguém ter de repetir os mesmos cliques.',
    chapters: [
      { t: 'Sistema antigo, passos repetidos', p: ['Consultar períodos diferentes no TabNet do DATASUS é repetir tudo num sistema lento e juntar os resultados à mão.'] },
      { t: 'Minha parte', p: ['A ideia do tema foi minha, e fiz os módulos de extração e de tratamento.'], list: [
        'Extração (RPA): o Selenium preenche os filtros e lê a tabela, com espera explícita em cada passo.',
        'Tratamento: some com os rodapés de “Total”, linhas e colunas vazias, e padroniza os nomes.',
      ] },
      { t: 'Feito para não parar', p: ['Cada período roda no próprio processo, o que já foi baixado é pulado numa nova execução e a leitura tenta três estratégias antes de desistir.'] },
      { t: 'Onde ainda depende de alguém', p: ['Se um período falha, é preciso rodar de novo: ele não tenta outra vez na mesma execução. E se o TabNet mudar a página, o robô só percebe quando um seletor para de funcionar.'] },
    ],
  },
  'amostra-47': {
    facts: { team: 'Equipe de cinco pessoas', stack: ['Python', 'Pygame'] },
    hook: 'Um mistério que só se resolve com lógica formal.',
    hero: '/media/amostra-47/preview.mp4?v=3',
    focusM: '50% 100%', // a caixa de diálogo do jogo fica embaixo
    chapters: [
      { t: 'O desafio', p: ['Fazer da lógica matemática algo que dá vontade de jogar: um caso de detetive que só se resolve por dedução, e um jogo em que o jogador faz esse mesmo raciocínio.'] },
      { t: 'A história', video: { src: '/media/amostra-47/abertura.mp4?v=2', poster: '/media/amostra-47/abertura.webp', voice: '/media/amostra-47/abertura.vtt', alt: 'Vídeo de abertura do jogo: a cidade em ruínas depois da pandemia, Giulia lendo o e-mail do pai e a chegada ao Complexo Helix' }, p: ['Há quatorze anos, a Amostra 47 escapou do Complexo Helix e parou o mundo. A culpa caiu sobre Giovani Pistori, o chefe de segurança. Hoje a filha dele, Giulia, acha um e-mail que o pai nunca leu e entra no laboratório abandonado para limpar o nome dele.'] },
      { t: 'De trás para a frente', p: ['Primeiro a prova lógica, depois a história que a esconde.'], list: [
        'Cada pista é uma premissa formal; a solução sai de Modus Ponens, Modus Tollens e De Morgan.',
        'Sete funcionários, cada um com função, história e ligação com uma evidência.',
        'Cenários, itens, mapas e sprites em pixel art, mais o vídeo de abertura.',
        'Os itens mudam de lugar a cada rodada: não dá para decorar o caminho.',
      ] },
      { t: 'Minha parte', p: ['Tudo foi feito em conjunto. Dentro disso, me dediquei principalmente à narrativa e à arte, incluindo os sprites dos personagens.'] },
    ],
  },
};

// Em inglês troca o texto e, quando existem, os vídeos com as telas em inglês; abas e opções continuam as mesmas.
const translate = (slug: string, s: Story): Story => {
  const e = storiesEn[slug];
  const own = (src: string) => (e.media ? src.replace(`/media/${slug}/`, `/media/${slug}/en/`).replace('/demo.mp4', '/preview.mp4') : src);
  return {
    ...s, hook: e.hook, facts: e.facts, close: e.close, hero: s.hero && own(s.hero), from: e.media ? 0 : s.from, original: e.native ? undefined : 'pt',
    reel: s.reel?.map((r, i) => ({ label: e.reel?.[i] ?? r.label, src: own(r.src), poster: own(r.poster) })),
    repo: s.repo && { ...s.repo, label: e.repo ?? s.repo.label },
    chapters: s.chapters.map((c, i) => {
      const { videoAlt, ...text } = e.chapters[i];
      return { ...text, reel: c.reel, video: c.video && { ...c.video, src: own(c.video.src), voice: c.video.voice && own(c.video.voice), alt: videoAlt ?? c.video.alt } };
    }),
  };
};
// A versão de celular fica ao lado: mesmo nome com "-m", gravada na tela do telefone (800×1000).
export const phoneOf = (src: string) => src.replace('/demo.mp4', '/preview.mp4').replace(/\.(mp4|webp)/, '-m.$1');
export const phonePoster = (src: string) => phoneOf(src).replace(/\.mp4.*$/, '.webp');
const english = Object.fromEntries(Object.entries(stories).map(([k, s]) => [k, translate(k, s)]));
export const storiesOf = (lang: Lang): Record<string, Story> => (lang === 'en' ? english : stories);

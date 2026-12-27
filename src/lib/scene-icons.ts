// Ícones de traço (viewBox 24) usados na cena Entender › Construir › Entregar.
export const ico: Record<string, string> = {
  planilha: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 4.5v15M15 4.5v15"/>',
  relogio: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.2 2"/>',
  repetir: '<path d="M4.5 12a7.5 7.5 0 0 1 13.2-4.9M19.5 12a7.5 7.5 0 0 1-13.2 4.9"/><path d="M18 3.5v4h-4M6 20.5v-4h4"/>',
  email: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
  doc: '<path d="M7 3.5h7l4.5 4.5v12.5H7z"/><path d="M14 3.5V8h4.5M10 13h5.5M10 16.5h5.5"/>',
  brilho: '<path d="M12 3.5 13.6 9 19 10.5l-5.4 1.6L12 17.5l-1.6-5.4L5 10.5 10.4 9z"/><path d="M18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
  saida: '<path d="M7 3.5h7l4.5 4.5v12.5H7z"/><path d="m10 14 2 2 4-4.2"/>',
  check: '<path d="m6 12.5 4 4 8-9"/>',
  engrenagem: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2.1 2.1M15.9 15.9 18 18M6 18l2.1-2.1M15.9 8.1 18 6"/>',
  painel: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9h17M8.5 9v10.5M11.5 16l2.5-3 2 2 2.5-3.5"/>',
};

// As três etapas.
export const stages = [
  { t: 'Entender', d: 'todo sistema começa ouvindo quem vai usá-lo: levanto as necessidades antes de escrever código.' },
  { t: 'Construir', d: 'automações, sistemas e assistentes com IA que tiram das pessoas o trabalho manual.' },
  { t: 'Entregar', d: 'coloco em produção e acompanho depois: implantação, suporte e monitoramento.' },
];

// Content of the hobby rooms on the home page. Images go in public/hobbies/<room>/.
import type { Lang } from '../i18n/ui';

type L = Record<Lang, string>;

// An artwork in the gallery: w and h give its shape, so the strip keeps each piece's proportions.
// title: a poster's own title, or a plain description in each language for untitled illustrations.
export interface Art { src: string; title: string | L; alt: L; medium: L; w: number; h: number; pixel?: boolean }
// taste/main: only filled in when known.
export interface Recipe { name: L; photo: string; alt: L; taste?: 'doce' | 'salgada'; main?: L }
// station: where the song sits on the radio dial of the music room
export type Station = 'indie' | 'folk' | 'jazz' | 'trilha' | 'rap' | 'sertanejo';
// preview: Apple Music's 30-second preview (iTunes Search API), played by the site's own
// player; the audio only loads when the visitor presses play.
export interface Song {
  title: string; artist: string; album: string; station: Station;
  preview: string; cover: string; apple: string; spotify: string; note?: L;
}

// Posters made in Affinity and digital illustrations. Images in public/hobbies/arte/.
export const arts: Art[] = [
  { src: '/hobbies/arte/9-to-5.webp', title: '9 to 5', alt: { pt: 'Pôster com uma pessoa de casaco vermelho caminhando entre losangos pretos, com a frase 9 to 5', en: 'Poster of a person in a red coat walking among black diamonds, with the words 9 to 5' }, medium: { pt: 'Pôster digital · Affinity', en: 'Digital poster · Affinity' }, w: 800, h: 1000 },
  { src: '/hobbies/arte/ilu-menina-seria.webp', title: { pt: 'Menina séria', en: 'Serious girl' }, alt: { pt: 'Retrato realista em tons de cinza de uma moça com um lenço escuro na cabeça, olhando para cima, sobre fundo preto', en: 'A realistic greyscale portrait of a young woman in a dark headscarf, looking up, on a black background' }, medium: { pt: 'Ilustração digital · realismo', en: 'Digital illustration · realism' }, w: 1080, h: 1080 },
  { src: '/hobbies/arte/bark.webp', title: 'Bark', alt: { pt: 'Pôster em preto e branco de um cachorro latindo, com a palavra BARK', en: 'Black and white poster of a barking dog, with the word BARK' }, medium: { pt: 'Pôster digital · Affinity', en: 'Digital poster · Affinity' }, w: 800, h: 1000 },
  { src: '/hobbies/arte/ilu-menina-de-lado.webp', title: { pt: 'Menina de lado', en: 'Girl in profile' }, alt: { pt: 'Uma menina de rabo de cavalo, de perfil, com o queixo apoiado no braço, em tons de vinho e laranja', en: 'A girl with a ponytail in profile, chin resting on her arm, in wine and orange tones' }, medium: { pt: 'Ilustração digital · 2D', en: 'Digital illustration · 2D' }, w: 1328, h: 1400 },
  { src: '/hobbies/arte/childhood-haul.webp', title: 'Childhood Haul', alt: { pt: 'Colagem com doces e salgadinhos da infância sobre um cupom fiscal, com o título Childhood Haul', en: 'Collage of childhood snacks over a receipt, titled Childhood Haul' }, medium: { pt: 'Pôster digital · Affinity', en: 'Digital poster · Affinity' }, w: 800, h: 1000 },
  { src: '/hobbies/arte/ilu-homem-de-lado.webp', title: { pt: 'Homem de lado', en: 'Man turning' }, alt: { pt: 'Um rapaz de cabelo escuro e cavanhaque olhando por cima do ombro, em tons de cinza', en: 'A young man with dark hair and a goatee looking over his shoulder, in greyscale' }, medium: { pt: 'Ilustração digital · semirrealismo', en: 'Digital illustration · semi-realism' }, w: 1080, h: 1080 },
  { src: '/hobbies/arte/reaching.webp', title: 'Reaching', alt: { pt: 'Pôster de duas mãos se alcançando em tons de fogo, com o título Reaching', en: 'Poster of two hands reaching for each other in fiery tones, titled Reaching' }, medium: { pt: 'Pôster digital · Affinity', en: 'Digital poster · Affinity' }, w: 800, h: 1000 },
  { src: '/hobbies/arte/ilu-menina-triste.webp', title: { pt: 'Menina triste', en: 'Sad girl' }, alt: { pt: 'Retrato realista em tons de cinza de uma menina de tranças baixas, com olhar triste', en: 'A realistic greyscale portrait of a girl with low braids and a sad look' }, medium: { pt: 'Ilustração digital · realismo', en: 'Digital illustration · realism' }, w: 1080, h: 1080 },
  { src: '/hobbies/arte/run.webp', title: 'Run', alt: { pt: 'Pôster de uma onça azul com uma mira no olho e a palavra RUN em vermelho', en: 'Poster of a blue jaguar with a target on its eye and the word RUN in red' }, medium: { pt: 'Pôster digital · Affinity', en: 'Digital poster · Affinity' }, w: 800, h: 1000 },
  { src: '/hobbies/arte/ilu-homem-azul.webp', title: { pt: 'Homem em azul', en: 'Man in blue' }, alt: { pt: 'Um rapaz de perfil em silhueta, iluminado em azul intenso com reflexos vermelhos', en: 'A young man in profile as a silhouette, lit in deep blue with red highlights' }, medium: { pt: 'Ilustração digital · semirrealismo', en: 'Digital illustration · semi-realism' }, w: 1080, h: 1080 },
  { src: '/hobbies/arte/who-are-you.webp', title: 'Who Are You?', alt: { pt: 'Tipografia borrada com a pergunta Who Are You?', en: 'Blurred typography asking Who Are You?' }, medium: { pt: 'Pôster digital · Affinity', en: 'Digital poster · Affinity' }, w: 736, h: 564 },
  { src: '/hobbies/arte/ilu-costas.webp', title: { pt: 'Costas', en: 'Back' }, alt: { pt: 'Estudo realista em tons de cinza das costas de um homem, com um casaco preto caindo dos braços', en: 'A realistic greyscale study of a man’s back, with a black coat slipping off his arms' }, medium: { pt: 'Ilustração digital · realismo', en: 'Digital illustration · realism' }, w: 990, h: 1400 },
  { src: '/hobbies/arte/my-love.webp', title: 'My Love', alt: { pt: 'Um coração anatômico em azul neon com veias vermelhas sobre fundo escuro', en: 'An anatomical heart in neon blue with red veins on a dark background' }, medium: { pt: 'Pôster digital · Affinity', en: 'Digital poster · Affinity' }, w: 800, h: 1000 },
  { src: '/hobbies/arte/ilu-menina.webp', title: { pt: 'Menina', en: 'Girl' }, alt: { pt: 'Uma moça de cabelo preto com franja, de rosto inclinado, olhando para o lado, sobre fundo cinza', en: 'A young woman with black hair and bangs, head tilted, looking aside, on a grey background' }, medium: { pt: 'Ilustração digital · 2D', en: 'Digital illustration · 2D' }, w: 1080, h: 1080 },
  { src: '/hobbies/arte/time-is-ticking.webp', title: 'Time Is Ticking', alt: { pt: 'Relógio quebrado em preto e lilás com as palavras time is ticking', en: 'A broken clock in black and lilac with the words time is ticking' }, medium: { pt: 'Pôster digital · Affinity', en: 'Digital poster · Affinity' }, w: 800, h: 1000 },
  { src: '/hobbies/arte/ilu-homem-olhando.webp', title: { pt: 'Homem olhando para o lado', en: 'Man looking away' }, alt: { pt: 'Retrato realista em tons de cinza de um senhor de cabelo branco, de suéter escuro e gola branca, olhando para baixo', en: 'A realistic greyscale portrait of an older man with white hair, in a dark sweater and white collar, looking down' }, medium: { pt: 'Ilustração digital · realismo', en: 'Digital illustration · realism' }, w: 990, h: 1400 },
  { src: '/hobbies/arte/flash-girl.webp', title: 'Flash Girl', alt: { pt: 'Retrato distorcido em preto e branco, gritando, com números ao lado', en: 'A distorted black and white portrait, screaming, with numbers beside it' }, medium: { pt: 'Pôster digital · Affinity', en: 'Digital poster · Affinity' }, w: 800, h: 1000 },
  { src: '/hobbies/arte/ilu-homem-frente.webp', title: { pt: 'Homem de frente', en: 'Man, front view' }, alt: { pt: 'Retrato em tons de cinza de um rapaz de cabelo cacheado, de frente', en: 'A greyscale portrait of a young man with curly hair, facing forward' }, medium: { pt: 'Ilustração digital · semirrealismo', en: 'Digital illustration · semi-realism' }, w: 1080, h: 1080 },
  { src: '/hobbies/arte/flower.webp', title: 'Flower', alt: { pt: 'Uma mulher de vestido estendendo as mãos para flores laranjas gigantes', en: 'A woman in a dress reaching up to giant orange flowers' }, medium: { pt: 'Pôster digital · Affinity', en: 'Digital poster · Affinity' }, w: 708, h: 1000 },
  { src: '/hobbies/arte/moments.webp', title: 'Moments', alt: { pt: 'Retrato desfocado em preto e branco, em movimento', en: 'A blurred black and white portrait in motion' }, medium: { pt: 'Pôster digital · Affinity', en: 'Digital poster · Affinity' }, w: 800, h: 1000 },
  { src: '/hobbies/arte/what-remains.webp', title: 'What Remains', alt: { pt: 'Retrato em tons de sépia se desfazendo como papel rasgado', en: 'A sepia portrait dissolving like torn paper' }, medium: { pt: 'Pôster digital · Affinity', en: 'Digital poster · Affinity' }, w: 710, h: 1000 },
  { src: '/hobbies/arte/are-you-still-there.webp', title: 'Are You Still There?', alt: { pt: 'Uma figura numa cabine telefônica numa rua escura e chuvosa, com uma luz ao lado', en: 'A figure at a phone booth on a dark rainy street, with a glow beside it' }, medium: { pt: 'Pôster digital · Affinity', en: 'Digital poster · Affinity' }, w: 802, h: 1000 },
];

// Recipes.
const R = '/hobbies/receitas/';
export const recipes: Recipe[] = [
  { name: { pt: 'Pão challah', en: 'Challah' }, photo: R + 'challah.webp', alt: { pt: 'Pão trançado com gergelim, fatiado sobre um pano', en: 'A braided sesame loaf, sliced on a cloth' } },
  { name: { pt: 'Torta de caramelo e chocolate', en: 'Caramel and chocolate tart' }, photo: R + 'torta-caramelo-chocolate.webp', alt: { pt: 'Torta de chocolate com flor de sal, em massa de biscoito', en: 'A chocolate tart with sea salt in a biscuit crust' }, taste: 'doce', main: { pt: 'chocolate + caramelo salgado', en: 'chocolate + salted caramel' } },
  { name: { pt: 'Empadão de frango cremoso', en: 'Creamy chicken pie' }, photo: R + 'empadao.webp', alt: { pt: 'Empadão dourado com tiras de massa cruzadas por cima', en: 'A golden pie with a lattice top' }, taste: 'salgada' },
  { name: { pt: 'Cookies', en: 'Cookies' }, photo: R + 'cookies.webp', alt: { pt: 'Cookies rachados num prato creme', en: 'Crackled cookies on a cream plate' }, taste: 'doce' },
  { name: { pt: 'Focaccia', en: 'Focaccia' }, photo: R + 'focaccia.webp', alt: { pt: 'Focaccia com queijo gratinado, com um pedaço mostrando o miolo aerado', en: 'Cheese-topped focaccia, one piece showing the airy crumb' } },
  { name: { pt: 'Baguete com azeitonas', en: 'Olive baguette' }, photo: R + 'baguete-azeitonas.webp', alt: { pt: 'Dois pães com azeitonas num prato oval', en: 'Two olive loaves on an oval plate' } },
  { name: { pt: 'Sanduíche de parmegiana', en: 'Parmigiana sandwich' }, photo: R + 'sanduiche-parmegiana.webp', alt: { pt: 'Sanduíche de parmegiana na ciabatta com batatas chips e queijo ralado', en: 'A parmigiana sandwich on ciabatta with potato chips and grated cheese' }, taste: 'salgada' },
  { name: { pt: 'Biscoitos de Natal', en: 'Christmas cookies' }, photo: R + 'biscoitos-natal.webp', alt: { pt: 'Biscoitos decorados de Papai Noel, boneco de neve, árvore e boneco de gengibre', en: 'Decorated cookies: Santa, a snowman, a tree and a gingerbread man' }, taste: 'doce' },
  { name: { pt: 'Ciabatta', en: 'Ciabatta' }, photo: R + 'ciabatta.webp', alt: { pt: 'Três pães ciabatta enfarinhados num prato', en: 'Three floured ciabatta rolls on a plate' } },
  { name: { pt: 'Rigatoni', en: 'Rigatoni' }, photo: R + 'rigatoni.webp', alt: { pt: 'Rigatoni ao molho cremoso com queijo ralado numa travessa', en: 'Rigatoni in a creamy sauce with grated cheese in a dish' }, taste: 'salgada' },
  { name: { pt: 'Pão australiano', en: 'Australian-style brown bread' }, photo: R + 'pao-australiano.webp', alt: { pt: 'Três pães escuros enfarinhados com cortes por cima', en: 'Three floured dark loaves with slashes on top' } },
  { name: { pt: 'Carne com alecrim', en: 'Beef with rosemary' }, photo: R + 'carne-com-alecrim.webp', alt: { pt: 'Bifes grelhados com ramos de alecrim numa travessa', en: 'Seared steaks with rosemary sprigs in a dish' }, taste: 'salgada' },
  { name: { pt: 'Biscoitos amanteigados', en: 'Butter cookies' }, photo: R + 'biscoitos-amanteigados.webp', alt: { pt: 'Dois biscoitos amanteigados com marcas de garfo num prato', en: 'Two butter cookies with fork marks on a plate' }, taste: 'doce' },
  { name: { pt: 'Bolo de chocolate quente', en: 'Warm chocolate cake' }, photo: R + 'bolo-chocolate-quente.webp', alt: { pt: 'Bolo de chocolate com cobertura brilhante numa forma quadrada', en: 'A chocolate cake with glossy frosting in a square tin' }, taste: 'doce' },
];
// Songs, ordered by station along the dial.
const A = 'https://audio-ssl.itunes.apple.com/itunes-assets/';
const I = 'https://is1-ssl.mzstatic.com/image/thumb/';
export const songs: Song[] = [
  { title: 'Prey', artist: 'The Neighbourhood', album: 'Wiped Out!', station: 'indie',
    preview: A + 'AudioPreview211/v4/97/a0/e0/97a0e005-5588-da79-9f30-d3db4852f419/mzaf_5395915338050175623.plus.aac.p.m4a',
    cover: I + 'Music211/v4/77/db/68/77db6860-5e0f-08ef-47e3-eb5915771dab/886445447897.jpg/300x300bb.jpg',
    apple: 'https://music.apple.com/br/album/prey/1030115907?i=1030116010', spotify: 'https://open.spotify.com/track/38kjFXYgPvtuXCPbHPMGte' },
  { title: 'R.I.P. 2 My Youth', artist: 'The Neighbourhood', album: 'Wiped Out!', station: 'indie',
    preview: A + 'AudioPreview211/v4/0b/39/79/0b39790d-b6b8-2e4c-eb52-4be26a1f576f/mzaf_6126660402020535656.plus.aac.p.m4a',
    cover: I + 'Music211/v4/77/db/68/77db6860-5e0f-08ef-47e3-eb5915771dab/886445447897.jpg/300x300bb.jpg',
    apple: 'https://music.apple.com/br/album/r-i-p-2-my-youth/1030115907?i=1030116024', spotify: 'https://open.spotify.com/track/07VBqWH6NG8L2ad3l84UKk' },
  { title: 'Skin and Bones', artist: 'David Kushner', album: 'Skin and Bones', station: 'indie',
    preview: A + 'AudioPreview221/v4/45/87/dd/4587dd8c-7540-968b-1541-9b8a0cfd4c0e/mzaf_973629725413778189.plus.aac.p.m4a',
    cover: I + 'Music211/v4/78/98/57/789857ae-33a1-205f-4a00-676931ce2ebb/196922783012_Cover.jpg/300x300bb.jpg',
    apple: 'https://music.apple.com/br/album/skin-and-bones/1796004692?i=1796004693', spotify: 'https://open.spotify.com/search/Skin%20and%20Bones%20David%20Kushner' },
  { title: 'Futile Devices', artist: 'Sufjan Stevens', album: 'The Age of Adz', station: 'folk',
    preview: A + 'AudioPreview221/v4/09/45/53/09455356-1910-ad2d-4fe0-89faf7627788/mzaf_14144850437763975954.plus.aac.p.m4a',
    cover: I + 'Music125/v4/87/e3/5e/87e35e56-ea3c-6a32-67c2-494d60c4b4b1/mzi.psjlbnst.jpg/300x300bb.jpg',
    apple: 'https://music.apple.com/br/album/futile-devices/392327958?i=392327968', spotify: 'https://open.spotify.com/track/4Zts9erRexAxILn5XjSwUN' },
  { title: 'Minor Swing', artist: 'Django Reinhardt & Stéphane Grappelli', album: 'Djangologie, 1937', station: 'jazz',
    preview: A + 'AudioPreview125/v4/38/70/0c/38700ccc-6df6-7068-339a-59f42d8fb9b4/mzaf_12505960464581660867.plus.aac.p.m4a',
    cover: I + 'Music/v4/5f/0b/67/5f0b67d0-cf9d-763c-4438-e15480aefa8f/5099945897153_1500x1500_300dpi.jpg/300x300bb.jpg',
    apple: 'https://music.apple.com/br/album/minor-swing/691546364?i=691546774', spotify: 'https://open.spotify.com/search/Minor%20Swing%20Django%20Reinhardt' },
  { title: 'Merry-Go-Round of Life', artist: 'Joe Hisaishi', album: 'O Castelo Animado (Howl’s Moving Castle)', station: 'trilha',
    preview: A + 'AudioPreview221/v4/b7/ee/8d/b7ee8d69-b935-608c-72ce-0c9050ce9145/mzaf_5341752709350124904.plus.aac.p.m4a',
    cover: I + 'Music126/v4/0a/0c/85/0a0c8531-746f-370e-db4d-29cc3cb20030/19UMGIM98620.rgb.jpg/300x300bb.jpg',
    apple: 'https://music.apple.com/br/album/merry-go-round-from-howls-moving-castle/1485854555?i=1485855104', spotify: 'https://open.spotify.com/search/Merry-Go-Round%20of%20Life%20Joe%20Hisaishi' },
  { title: 'Rainha da Pista', artist: 'ConeCrewDiretoria', album: 'Rainha da Pista', station: 'rap',
    preview: A + 'AudioPreview211/v4/36/75/03/367503cf-709c-bd7b-a4bf-d4e1ca7e6e76/mzaf_3307669668407703735.plus.aac.p.m4a',
    cover: I + 'Music211/v4/cd/c4/4b/cdc44bfb-f77f-863a-a83d-39c5f9aa2a74/196873649108.jpg/300x300bb.jpg',
    apple: 'https://music.apple.com/br/album/rainha-da-pista/1842212987?i=1842214224', spotify: 'https://open.spotify.com/search/Rainha%20da%20Pista%20ConeCrewDiretoria' },
  { title: 'De Love', artist: '1Kilo, Pelé MilFlows & GAAB', album: 'De Love', station: 'rap',
    preview: A + 'AudioPreview211/v4/5e/9a/54/5e9a542a-3c51-d62d-7f3c-f2019bec48b3/mzaf_4475914779580289351.plus.aac.p.m4a',
    cover: I + 'Music114/v4/a9/32/e5/a932e57c-0038-67af-7c11-c477f5dfe14d/0.jpg/300x300bb.jpg',
    apple: 'https://music.apple.com/br/album/de-love/1447945295?i=1447945299', spotify: 'https://open.spotify.com/search/De%20Love%201Kilo' },
  { title: 'Nada Com Nada', artist: 'Gustavo Mioto & Grupo Menos É Mais', album: 'Nada Com Nada (Ao Vivo)', station: 'sertanejo',
    preview: A + 'AudioPreview221/v4/b9/fe/4d/b9fe4db7-0fb0-ccb6-53dc-e8cf759397cd/mzaf_4842283483296358242.plus.aac.p.m4a',
    cover: I + 'Music211/v4/bd/58/69/bd5869d5-ed57-f49d-1d32-f20714ac1b1b/24UM1IM30223.rgb.jpg/300x300bb.jpg',
    apple: 'https://music.apple.com/br/album/nada-com-nada-ao-vivo/1780635099?i=1780635102', spotify: 'https://open.spotify.com/search/NADA%20COM%20NADA%20Gustavo%20Mioto' },
  { title: 'Assunto Delicado', artist: 'Guilherme & Benuto feat. Xand Avião', album: 'Assunto Delicado (Ao Vivo)', station: 'sertanejo',
    preview: A + 'AudioPreview211/v4/46/12/b2/4612b2e0-1cce-64d0-2a53-3646502b9cd4/mzaf_7523809033036589555.plus.aac.p.m4a',
    cover: I + 'Music221/v4/af/0c/b7/af0cb7e6-7162-4502-7302-87cacf16ea05/196589366351.jpg/300x300bb.jpg',
    apple: 'https://music.apple.com/br/album/assunto-delicado-ao-vivo/1637538178?i=1637538186', spotify: 'https://open.spotify.com/track/3yHXEidSu4gYVRqKoI653O' },
];

// Conteúdo central do site. Edite aqui textos, contatos e links.
// Itens marcados com "CONFIRMAR" precisam ser validados com a Urbanizamos.

export const CTA_CONTATO = 'Falar no WhatsApp';
export const CTA_SIMULADOR = 'Simular parcelas';

export const site = {
  nome: 'Gran Lago',
  nomeCompleto: 'Gran Lago Condomínio Horizontal',
  url: 'https://condominiogranlago.com.br',
  titulo: 'Gran Lago | Condomínio horizontal com lago na GO-020, Goiânia',
  descricao:
    'Lotes no Gran Lago Condomínio Horizontal, na GO-020, a 15 minutos do Shopping Flamboyant: lago pronto, 35 mil m² de área verde e mais de 40 itens de lazer.',
  gtm: 'GTM-W29KG9ZZ',
  googleVerification: '',

  contato: {
    // CONFIRMAR: (62) 9990-4335 tem só 8 dígitos; celular/WhatsApp costuma ter 9.
    whatsapp: '556299904335',
    whatsappMensagem: 'Olá! Vim pelo site e quero saber mais sobre o Gran Lago.',
    telefoneVendas: '(62) 9990-4335',
    telefoneVendasLink: '+556299904335',
    telefoneRelacionamento: '(62) 3142-5059',
    telefoneRelacionamentoLink: '+556231425059',
    horarioRelacionamento: 'Dias úteis, das 8h às 18h',
    enderecoVendas: 'Av. 136, Qd. F-42-A, Lt. 45, Setor Sul, Goiânia - GO, 74093-250',
    instagram: 'https://www.instagram.com/urbanizamos/',
  },

  links: {
    tour360: 'https://condominiogranlago.com.br/tour360/index.htm',
    simulador: 'https://gransimulador.netlify.app/simulador',
    urbanizamos: 'https://urbanizamos.com.br',
    vgv: 'https://maisvgvbrasil.com.br',
  },

  legal:
    'Loteamento do tipo fechado denominado Gran Lago Condomínio Horizontal, de responsabilidade da Vale do Jordão Empreendimentos LTDA, inscrita no CNPJ 50.215.980/0001-18. Empreendimento registrado sob a matrícula nº 27.286 no Cartório de Registro de Imóveis de Bela Vista de Goiás - GO. Fotos reais do empreendimento em obras; itens ainda não concluídos podem sofrer alteração. Perspectivas artísticas preliminares, sujeitas a alteração.',
};

export const menu = [
  { label: 'O lugar', href: '/#conceito' },
  { label: 'Localização', href: '/#localizacao' },
  { label: 'Lazer', href: '/#lazer' },
  { label: 'Tour 360', href: '/#tour' },
  { label: 'Galeria', href: '/#galeria' },
  { label: 'Obras', href: '/#obras' },
];

export const destaques = [
  { valor: 15, prefixo: '', sufixo: ' min', rotulo: 'do Shopping Flamboyant, pela GO-020' },
  { valor: 35, prefixo: '', sufixo: ' mil m²', rotulo: 'de área verde, com paisagismo biofílico' },
  { valor: 40, prefixo: '+', sufixo: '', rotulo: 'itens de lazer distribuídos ao redor do lago' },
];

// Lazer agrupado por tema (a lista original tinha 42 itens com repetições).
export const lazer = [
  {
    tema: 'Natureza',
    titulo: 'O lago no centro de tudo',
    imagem: '/img/galeria/gran-lago-11.webp',
    itens: ['Lago', 'Camping', 'Casa na árvore', 'Praça de aromas', 'Alimentador de pássaros', 'Estar contemplação', 'Chafariz iluminado'],
  },
  {
    tema: 'Esporte',
    titulo: 'Para quem gosta de movimento',
    imagem: '/img/galeria/gran-lago-17.webp',
    itens: ['Quadras de beach tennis', 'Quadra de tênis', 'Campo society', 'Quadra poliesportiva', 'Pump track', 'Bike station', 'Estar de slackline'],
  },
  {
    tema: 'Bem-estar',
    titulo: 'Corpo e mente em equilíbrio',
    imagem: '/img/galeria/gran-lago-19.webp',
    itens: ['Academia e piscina', 'Health care', 'Estar fitness', 'Estar refrescante', 'Estar para leitura'],
  },
  {
    tema: 'Gastronomia',
    titulo: 'Encontros com sabor',
    imagem: '/img/galeria/gran-lago-15.webp',
    itens: ['Espaços gourmet', 'BBQ lounges', 'Beer lounge', 'Wine lounge', 'Mall comercial'],
  },
  {
    tema: 'Família',
    titulo: 'Infância ao ar livre',
    imagem: '/img/galeria/gran-lago-22.webp',
    itens: ['Playgrounds', 'Play aventura', 'Estar jogos', 'Praça de convívio', 'Praça de eventos com palco', 'Praça de ativações'],
  },
  {
    tema: 'Pet e serviços',
    titulo: 'Tudo pensado nos detalhes',
    imagem: '/img/galeria/gran-lago-16.webp',
    itens: ['Pet square', 'Estar pet', 'Portaria', 'Carregador para carro elétrico', 'Calibrador de pneus', 'Banheiros de apoio'],
  },
];

export const diferenciais = [
  {
    titulo: 'Energia subterrânea',
    texto: 'Rede de baixa tensão enterrada: ruas livres de postes e fios, com a paisagem em primeiro plano.',
    imagem: '/img/galeria/gran-lago-13.webp',
  },
  {
    titulo: 'Monitoramento 24 horas',
    texto: 'Portaria, fechamento perimetral e vigilância contínua para viver com tranquilidade.',
    imagem: '',
  },
  {
    titulo: 'Lazer e bem-estar',
    texto: 'Mais de 40 itens de lazer entre o lago, as praças, os caminhos e as áreas esportivas.',
    imagem: '/img/galeria/gran-lago-21.webp',
  },
];

export const assinaturas = [
  {
    nome: 'Takeda Design',
    papel: 'Paisagismo',
    texto: 'Com 39 anos de experiência, especialistas em paisagismo biofílico.',
    foto: '/img/takeda.webp',
  },
  {
    nome: 'Allan Sávio · All Design',
    papel: 'Arquitetura',
    texto: 'Projetar lugares acolhedores, plenos de possibilidades para viver, expressando as qualidades essenciais do lugar.',
    foto: '/img/allan-savio.webp',
  },
];

// Fotos reais do empreendimento, na ordem em que aparecem na galeria.
export const galeria = [
  { src: '/img/galeria/gran-lago-1.webp', alt: 'Deck de madeira à beira do lago, com gramado e caminho', horizontal: false },
  { src: '/img/galeria/gran-lago-2.webp', alt: 'Bancos ao longo da orla do lago', horizontal: false },
  { src: '/img/galeria/gran-lago-3.webp', alt: 'Pérgola de madeira na margem do lago', horizontal: false },
  { src: '/img/galeria/gran-lago-4.webp', alt: 'Painéis solares instalados no empreendimento', horizontal: false },
  { src: '/img/galeria/gran-lago-5.webp', alt: 'Vista aérea das ruas abertas e da marcação dos lotes', horizontal: false },
  { src: '/img/galeria/gran-lago-6.webp', alt: 'Caminho de terra batida contornando o lago', horizontal: false },
  { src: '/img/galeria/gran-lago-7.webp', alt: 'Pérgola e gramado sobre a orla do lago', horizontal: false },
  { src: '/img/galeria/gran-lago-8.webp', alt: 'Playground de madeira visto de cima', horizontal: false },
  { src: '/img/galeria/gran-lago-9.webp', alt: 'Playground e deck entre as árvores, com o lago ao fundo', horizontal: true },
  { src: '/img/galeria/gran-lago-10.webp', alt: 'Playground ao lado do lago', horizontal: false },
  { src: '/img/galeria/gran-lago-11.webp', alt: 'Lago com pérgola e caminho de contorno', horizontal: false },
  { src: '/img/galeria/gran-lago-12.webp', alt: 'Vista do lago a partir do alto, com área de convivência', horizontal: false },
  { src: '/img/galeria/gran-lago-13.webp', alt: 'Vista aérea do lago em meio ao cerrado', horizontal: true },
  { src: '/img/galeria/gran-lago-14.webp', alt: 'Orla do lago com pérgolas ao fundo', horizontal: false },
  { src: '/img/galeria/gran-lago-15.webp', alt: 'Caminho curvo com bancos e pérgola ao longo do lago', horizontal: true },
  { src: '/img/galeria/gran-lago-16.webp', alt: 'Banco e lixeira em meio à mata preservada', horizontal: false },
  { src: '/img/galeria/gran-lago-17.webp', alt: 'Caminho de passeio entre o lago e as árvores', horizontal: true },
  { src: '/img/galeria/gran-lago-18.webp', alt: 'Pérgola de madeira sobre o gramado', horizontal: false },
  { src: '/img/galeria/gran-lago-19.webp', alt: 'Pérgola com vista para o lago', horizontal: false },
  { src: '/img/galeria/gran-lago-20.webp', alt: 'Caminho de contorno ao lado da orla de pedras', horizontal: false },
  { src: '/img/galeria/gran-lago-21.webp', alt: 'Casa na árvore construída em madeira', horizontal: false },
  { src: '/img/galeria/gran-lago-22.webp', alt: 'Escorregador do playground com o lago ao fundo', horizontal: false },
  { src: '/img/galeria/gran-lago-23.webp', alt: 'Torre do playground com escorregador tubular', horizontal: false },
  { src: '/img/galeria/gran-lago-24.webp', alt: 'Escorregador tubular do playground', horizontal: true },
  { src: '/img/galeria/gran-lago-25.webp', alt: 'Guarda-corpo de madeira da casa na árvore', horizontal: false },
  { src: '/img/galeria/gran-lago-26.webp', alt: 'Casa na árvore entre os troncos', horizontal: false },
  { src: '/img/galeria/gran-lago-27.webp', alt: 'Varanda coberta da casa na árvore', horizontal: false },
  { src: '/img/galeria/gran-lago-28.webp', alt: 'Deck coberto com vista para o lago', horizontal: true },
  { src: '/img/galeria/gran-lago-29.webp', alt: 'Casa na árvore vista de baixo', horizontal: false },
  { src: '/img/galeria/gran-lago-30.webp', alt: 'Vista aérea do lago e do entorno', horizontal: true },
];

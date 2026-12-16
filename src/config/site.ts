/**
 * Dados da Brann em um só lugar.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

/** Número só com dígitos, com DDI e DDD (ex.: o Brasil começa com 55). */
const whatsappNumber = '5548998410334';
const whatsappMessage = 'Olá! Vim pelo site da Brann e gostaria de conversar.';
const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(whatsappMessage)}`;

export const site = {
  name: 'Brann Marketing Digital',
  tagline: 'Presença digital com posicionamento e resultado.',
  description:
    'Agência de marketing digital: redes sociais, criação de sites, identidade visual e produção de vídeos, com estratégia e resultado.',
  url: 'https://brannmarketing.com.br',
  locale: 'pt-BR',

  /** Ano de fundação, usado no schema. */
  foundingYear: '2021',

  /** Imagem padrão de compartilhamento (1200x630). Caminho a partir de public/. */
  ogImage: '/og.jpg',

  /** Cidade-sede. É o foco do SEO local e a base do atendimento. */
  city: 'Tubarão',

  /**
   * Cidades atendidas, Tubarão primeiro. Alimenta o areaServed do schema.
   * São os 18 municípios da AMUREL (Associação de Municípios da Região de
   * Laguna). Criciúma e Içara ficaram de fora porque pertencem à AMREC;
   * se o atendimento chegar lá, entram aqui e o texto deixa de dizer AMUREL.
   */
  areaServed: [
    'Tubarão',
    'Armazém',
    'Braço do Norte',
    'Capivari de Baixo',
    'Grão-Pará',
    'Gravatal',
    'Imaruí',
    'Imbituba',
    'Jaguaruna',
    'Laguna',
    'Pedras Grandes',
    'Pescaria Brava',
    'Rio Fortuna',
    'Sangão',
    'Santa Rosa de Lima',
    'São Ludgero',
    'São Martinho',
    'Treze de Maio',
  ],

  /** As vizinhas de maior porte, para citar em texto sem listar as 18. */
  mainCities: [
    'Tubarão',
    'Laguna',
    'Capivari de Baixo',
    'Braço do Norte',
    'Imbituba',
  ],

  region: {
    state: 'SC',
    stateName: 'Santa Catarina',
    country: 'BR',
    /** Nome da região, usado em texto e no schema. */
    name: 'AMUREL',
    fullName: 'região da AMUREL',
  },

  contact: {
    whatsapp: whatsappUrl,
    whatsappDisplay: '+55 48 99841-0334',
  },

  /**
   * Dados do negócio local. Têm de ser idênticos ao Perfil da Empresa no
   * Google (nome, endereço e telefone iguais em todo lugar = NAP consistente).
   */
  business: {
    legalId: '41.210.614/0001-85',
    foundingDate: '2021-03-15',
    address: {
      street: 'Avenida Patrício Lima, nº 601',
      district: 'Humaitá',
      city: 'Tubarão',
      state: 'SC',
      postalCode: '88704-710',
      country: 'BR',
    },
    /** Coordenadas do pino no Google Maps. */
    geo: { latitude: -28.4745511, longitude: -49.0107546 },
    /** Link do Perfil da Empresa no Google Maps. */
    mapsUrl: 'https://maps.google.com/?cid=6490787909389834340',
    /** Horário comercial, igual ao do Perfil da Empresa no Google. */
    hours: {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
      label: 'Segunda a sexta, das 8h às 18h',
    },
  },

  cta: {
    label: 'Fale conosco',
    href: whatsappUrl,
  },

  nav: [
    { label: 'Sobre', href: '/#sobre' },
    { label: 'Serviços', href: '/#servicos' },
    { label: 'Equipe', href: '/#equipe' },
    { label: 'Blog', href: '/#blog' },
    { label: 'Contato', href: '/#contato' },
  ] satisfies NavLink[],

  social: [
    { label: 'WhatsApp', href: whatsappUrl, icon: 'simple-icons:whatsapp' },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/brannmarketing/',
      icon: 'simple-icons:instagram',
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/brannmarketing',
      icon: 'simple-icons:facebook',
    },
  ] satisfies SocialLink[],

  footerColumns: [
    {
      title: 'Serviços',
      links: [
        {
          label: 'Gestão de redes sociais',
          href: '/servicos/gestao-de-redes-sociais/',
        },
        { label: 'Criação de site', href: '/servicos/criacao-de-sites/' },
        {
          label: 'Criação de identidade visual',
          href: '/servicos/identidade-visual/',
        },
        { label: 'Produção de vídeos', href: '/servicos/producao-de-videos/' },
        { label: 'SEO estrutural', href: '/servicos/seo-estrutural/' },
        { label: 'Tráfego pago', href: '/servicos/trafego-pago/' },
        { label: 'Captação de leads', href: '/servicos/captacao-de-leads/' },
        {
          label: 'Ferramentas digitais sob medida',
          href: '/servicos/ferramentas-digitais/',
        },
        { label: 'Ver todos os serviços', href: '/servicos/' },
      ],
    },
    {
      title: 'Empresa',
      links: [
        { label: 'Sobre', href: '/#sobre' },
        { label: 'Equipe', href: '/#equipe' },
        {
          label: 'Marketing digital em Tubarão',
          href: '/marketing-digital-tubarao/',
        },
        { label: 'Blog', href: '/blog/' },
        { label: 'Contato', href: '/#contato' },
      ],
    },
  ] satisfies FooterColumn[],

  legalLinks: [
    { label: 'Política de privacidade', href: '/politica-de-privacidade/' },
    { label: 'Cookies', href: '/politica-de-privacidade/#cookies' },
  ] satisfies NavLink[],
} as const;

export type Site = typeof site;

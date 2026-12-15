import type { ImageMetadata } from 'astro';

import fotoRedes from '../assets/servicos/gestao-redes-sociais.jpg';
import fotoSite from '../assets/servicos/criacao-site.jpg';
import fotoIdentidade from '../assets/servicos/identidade-visual.jpg';
import fotoVideos from '../assets/servicos/producao-videos.jpg';
import fotoSeo from '../assets/servicos/seo-estrutural.jpg';
import fotoTrafego from '../assets/servicos/trafego-pago.jpg';
import fotoLeads from '../assets/servicos/captacao-leads.jpg';
import fotoFerramentas from '../assets/servicos/ferramentas-sob-medida.jpg';

export interface Ilustracao {
  src: ImageMetadata;
  alt: string;
}

/**
 * As ilustrações dos serviços, indexadas pelo slug.
 *
 * São as mesmas imagens da home e das páginas de serviço. Nenhuma imagem nova
 * entra aqui: quando um post aponta para um serviço, ele reaproveita a
 * ilustração dele.
 */
export const ilustracoes: Record<string, Ilustracao> = {
  'gestao-de-redes-sociais': {
    src: fotoRedes,
    alt: 'Ilustração 3D de um celular com curtidas, comentários e notificações',
  },
  'criacao-de-sites': {
    src: fotoSite,
    alt: 'Ilustração 3D de uma página de site com imagem, textos e botões',
  },
  'identidade-visual': {
    src: fotoIdentidade,
    alt: 'Ilustração 3D de uma paleta de tintas, amostras de cores e um lápis',
  },
  'producao-de-videos': {
    src: fotoVideos,
    alt: 'Ilustração 3D de uma câmera de vídeo, uma claquete e um botão de play',
  },
  'seo-estrutural': {
    src: fotoSeo,
    alt: 'Ilustração 3D de uma barra de busca com uma lupa sobre o primeiro resultado',
  },
  'trafego-pago': {
    src: fotoTrafego,
    alt: 'Ilustração 3D de uma janela de site com um cursor clicando em um anúncio e um alvo',
  },
  'captacao-de-leads': {
    src: fotoLeads,
    alt: 'Ilustração 3D de um funil que transforma contatos em um cartão de lead',
  },
  'ferramentas-digitais': {
    src: fotoFerramentas,
    alt: 'Ilustração 3D de peças de quebra-cabeça, uma engrenagem e um painel de gráficos',
  },
};

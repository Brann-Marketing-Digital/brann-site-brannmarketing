import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { servicos } from '../config/servicos';
import { getPosts } from '../lib/blog';

/**
 * llms.txt — índice do site em texto, para sistemas de IA entenderem a
 * estrutura sem precisar interpretar HTML. Gerado a partir da mesma fonte das
 * páginas, para não sair do ar quando um serviço mudar.
 * Formato: https://llmstxt.org
 */
export const GET: APIRoute = async () => {
  const posts = await getPosts();

  const linhas = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `Agência de marketing digital com base em ${site.city}, ${site.region.stateName}, fundada em ${site.foundingYear}. Atende presencialmente os municípios da ${site.region.fullName} (${site.areaServed.join(', ')}) e remotamente o restante do Brasil.`,
    '',
    '## Serviços',
    '',
    ...servicos.map(
      (s) => `- [${s.title}](${site.url}/servicos/${s.slug}/): ${s.resposta}`,
    ),
    '',
    '## Páginas',
    '',
    `- [Início](${site.url}/): apresentação da agência, serviços, equipe e contato.`,
    `- [Serviços](${site.url}/servicos/): lista completa dos serviços.`,
    `- [Marketing digital em ${site.city}](${site.url}/marketing-digital-tubarao/): atendimento na cidade e na ${site.region.fullName}, cidades atendidas e perguntas frequentes.`,
    `- [Blog](${site.url}/blog/): artigos sobre marketing digital, tráfego pago e SEO local.`,
    `- [Política de privacidade](${site.url}/politica-de-privacidade/): tratamento de dados e cookies.`,
    '',
    ...(posts.length > 0
      ? [
          '## Blog',
          '',
          ...posts.map(
            (post) =>
              `- [${post.data.title}](${site.url}/blog/${post.id}/): ${post.data.description}`,
          ),
          '',
        ]
      : []),
    '## Contato',
    '',
    `- Endereço: ${site.business.address.street} – ${site.business.address.district}, ${site.business.address.city} – ${site.business.address.state}, ${site.business.address.postalCode}`,
    `- Horário: ${site.business.hours.label}`,
    `- WhatsApp: ${site.contact.whatsappDisplay}`,
    `- Google Maps: ${site.business.mapsUrl}`,
    `- CNPJ: ${site.business.legalId}`,
    ...site.social
      .filter((s) => !s.href.includes('wa.me'))
      .map((s) => `- ${s.label}: ${s.href}`),
    '',
  ];

  return new Response(linhas.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};

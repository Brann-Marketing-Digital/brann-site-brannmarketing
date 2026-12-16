import { getCollection, type CollectionEntry } from 'astro:content';
import { ilustracoes, type Ilustracao } from './imagens';

export type Post = CollectionEntry<'blog'>;

/**
 * Posts publicados, do mais novo para o mais antigo.
 *
 * Descarta rascunhos e tudo que ainda não chegou na data. Como o build roda no
 * servidor, "agora" é o momento do build: post com data futura simplesmente
 * não gera página, não entra na listagem e não entra no sitemap.
 */
export async function getPosts(): Promise<Post[]> {
  // BLOG_AGORA=2027-12-31 npm run build simula outra data, para conferir
  // localmente os posts programados. Sem a variável, vale o momento do build.
  const simulado = process.env.BLOG_AGORA
    ? Date.parse(process.env.BLOG_AGORA)
    : NaN;
  const agora = Number.isNaN(simulado) ? Date.now() : simulado;
  const posts = await getCollection('blog', ({ data }) => !data.draft);

  return posts
    .filter((post) => post.data.pubDate.getTime() <= agora)
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

/** Data por extenso, em português. */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Data no formato que o atributo datetime do <time> espera. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * Capa do post: a foto própria quando existe; senão, a ilustração do serviço
 * relacionado. Sem nenhuma das duas, o post fica sem imagem.
 */
export function getCapa(post: Post): Ilustracao | undefined {
  const { cover, coverAlt, title, servico } = post.data;
  if (cover) return { src: cover, alt: coverAlt ?? title };
  return servico ? ilustracoes[servico] : undefined;
}

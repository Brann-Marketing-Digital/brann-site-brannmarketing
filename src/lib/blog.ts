import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/**
 * Posts publicados, do mais novo para o mais antigo.
 *
 * Descarta rascunhos e tudo que ainda não chegou na data. Como o build roda no
 * servidor, "agora" é o momento do build: post com data futura simplesmente
 * não gera página, não entra na listagem e não entra no sitemap.
 */
export async function getPosts(): Promise<Post[]> {
  const agora = Date.now();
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

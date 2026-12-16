import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/**
 * Posts do blog.
 *
 * Cada post é um .md em src/content/blog/. A data em `pubDate` manda: o site é
 * estático, então o post só existe depois que um build roda com a data já
 * vencida. É assim que a publicação fica programada — o arquivo entra no
 * repositório com data futura e aparece sozinho no dia certo, desde que o
 * workflow do GitHub Actions rode todo dia.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      /** H1 e título da aba. */
      title: z.string(),
      /** Meta description e resumo nos cards: entre 70 e 160 caracteres. */
      description: z.string(),
      /** Data de publicação. No futuro = ainda não aparece no site. */
      pubDate: z.coerce.date(),
      /** Data da última revisão, quando houver. */
      updatedDate: z.coerce.date().optional(),
      /** Etiqueta curta mostrada no card. */
      category: z.string().default('Marketing digital'),
      /** Slug do serviço relacionado, para o link interno no fim do post. */
      servico: z.string().optional(),
      /**
       * Foto de capa, caminho relativo ao .md (ex.: ./capas/arquivo.jpg).
       * Fotos de banco de imagem de uso comercial livre; a origem fica em
       * `coverCredit`. Sem capa, o card usa a ilustração do serviço.
       */
      cover: image().optional(),
      /** Texto alternativo da capa: o que a foto mostra. */
      coverAlt: z.string().optional(),
      /** De onde veio a foto (banco e autor), para o registro. */
      coverCredit: z.string().optional(),
      /** Segura o post fora do site mesmo com a data vencida. */
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };

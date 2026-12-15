import { defineCollection, z } from 'astro:content';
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
  schema: z.object({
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
    /** Segura o post fora do site mesmo com a data vencida. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };

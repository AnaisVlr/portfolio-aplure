import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Articles de blog : src/content/blog/<langue>/<slug>.md.
 * Les fichiers préfixés par « _ » (modèles) sont ignorés.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().min(50).max(160),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** Même valeur pour un article et sa traduction (lien hreflang). */
    translationKey: z.string().optional(),
  }),
});

export const collections = { blog };

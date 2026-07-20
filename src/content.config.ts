import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Schema decided now so the eventual article-page scope doesn't need a
// breaking change — see docs/landing-page-plan.md Scope 2 in prompter-pwa.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    date: z.coerce.date(),
    cover: z.string().optional(),
    category: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };

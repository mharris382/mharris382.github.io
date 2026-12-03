import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    // id is auto-derived from the filename — do not add it here
    summary: z.string(),
    role: z.string(),
    dates: z.string().optional(),
    status: z.string().optional(),
    teamContext: z.string().optional(),
    technologies: z.array(z.string()).default([]),
    /** 'major' uses the full case-study layout; 'legacy' uses the simpler layout */
    projectType: z.enum(['major', 'legacy']),
    /** Show this project in the homepage featured section */
    featured: z.boolean().default(false),
    /** Lower numbers appear first in listings */
    order: z.number().default(99),
    thumbnail: z.string().optional(),
    thumbnailAlt: z.string().optional(),
    hero: z.string().optional(),
    heroAlt: z.string().optional(),
    links: z
      .object({
        product: z.string().nullable().optional(),
        documentation: z.string().nullable().optional(),
        source: z.string().nullable().optional(),
        demo: z.string().nullable().optional(),
      })
      .optional(),
    /** Draft projects do not appear in production listings or generated pages */
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };

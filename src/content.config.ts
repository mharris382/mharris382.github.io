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

const studies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/studies' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    /** Category of investigation */
    studyType: z.enum(['technical-study', 'recreation', 'experiment', 'prototype']),
    /** High-level topics this study addresses (e.g. PCG, Procedural Generation) */
    focusAreas: z.array(z.string()).default([]),
    /** Tools and relevant versions used (e.g. "Unreal Engine 5.4", "PCG Framework") */
    tools: z.array(z.string()).default([]),
    dates: z.string().optional(),
    /** Brief description of supplied assets, tutorial, or reference project used as a starting point */
    startingPoint: z.string().optional(),
    thumbnail: z.string().optional(),
    thumbnailAlt: z.string().optional(),
    hero: z.string().optional(),
    heroAlt: z.string().optional(),
    /** Optional short demonstration video for the hero slot */
    heroVideo: z.string().optional(),
    /** Poster image to show before the video plays */
    heroVideoPoster: z.string().optional(),
    /** Structured credits and reference links */
    references: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().optional(),
          attribution: z.string().optional(),
        }),
      )
      .default([]),
    links: z
      .object({
        artstation: z.string().nullable().optional(),
        source: z.string().nullable().optional(),
        demo: z.string().nullable().optional(),
      })
      .optional(),
    /** Show this study in the homepage Studies & Experiments section (up to 3) */
    featured: z.boolean().default(false),
    /** Lower numbers appear first in listings */
    order: z.number().default(99),
    /** Draft studies are excluded from all routes and listings */
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, studies };

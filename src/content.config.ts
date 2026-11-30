import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PROJECT_CATEGORIES } from './data/categories';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Short name used in compact links, e.g. "RIPPLE". Defaults to the title. */
      shortTitle: z.string().optional(),
      /** One or two sentences shown on cards and as the page lead. */
      summary: z.string(),
      category: z.enum(PROJECT_CATEGORIES),
      tags: z.array(z.string()).default([]),
      /** Free-form period, e.g. "Sep 2024 — May 2025". */
      period: z.string().optional(),
      /** Where the work was done, e.g. "HiRo Lab, IISc Bangalore". */
      org: z.string().optional(),
      supervisor: z.string().optional(),
      /** Lower numbers are listed first. */
      order: z.number().default(100),
      /** Featured projects appear on the home page. */
      featured: z.boolean().default(false),
      /** Optional cover image, path relative to the MDX file (e.g. ./images/cover.png). */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Id of a related entry in the `publications` collection. */
      publication: z.string().optional(),
      links: z
        .array(z.object({ label: z.string(), href: z.string() }))
        .default([]),
      draft: z.boolean().default(false),
    }),
});

const publications = defineCollection({
  loader: glob({ base: './src/content/publications', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1),
    /** Set when the author list is truncated with "et al." */
    etAl: z.boolean().default(false),
    venue: z.string(),
    year: z.number().int(),
    status: z.enum(['published', 'accepted', 'submitted', 'preprint']),
    /** Short abstract-style summary shown in lists. */
    summary: z.string(),
    /**
     * Path of the full paper inside /public, e.g. "/papers/ripple.pdf".
     * When set, the paper page embeds the PDF and shows a download button.
     */
    pdf: z.string().startsWith('/').optional(),
    /** Id of a related entry in the `projects` collection. */
    project: z.string().optional(),
    links: z
      .array(z.object({ label: z.string(), href: z.string() }))
      .default([]),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, publications, notes };

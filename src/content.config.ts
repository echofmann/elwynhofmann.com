// Defines what a "project" is. Each project is one Markdown file in
// src/content/projects/. The frontmatter (the block between the --- lines)
// is checked against this schema at build time, so a typo or a missing
// image fails the build instead of shipping a broken page.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string().optional(),
      year: z.number(),
      location: z.string(),
      program: z.string(),
      course: z.string(),
      collaborators: z.string().optional(),
      // Lower numbers come first on the Work page.
      order: z.number(),
      // Set to true to show this project's cover in the homepage slideshow.
      featured: z.boolean().default(false),
      // Hidden projects build but are not listed anywhere.
      draft: z.boolean().default(false),
      cover: image(),
      coverAlt: z.string(),
      // The image sequence on the project page.
      //   full  = edge to edge (renders)
      //   wide  = large, with margins (most drawings)
      //   half  = two halves in a row sit side by side
      gallery: z.array(
        z.object({
          src: image(),
          alt: z.string(),
          size: z.enum(['full', 'wide', 'half']).default('wide'),
          caption: z.string().optional(),
        })
      ),
    }),
});

export const collections = { projects };

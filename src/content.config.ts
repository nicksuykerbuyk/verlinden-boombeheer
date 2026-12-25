/** Diensten: één bestand per dienst in src/content/diensten/. */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const diensten = defineCollection({
  loader: glob({ base: './src/content/diensten', pattern: '*.yml' }),
  schema: ({ image }) => {
    const foto = z.object({ src: image(), alt: z.string() });
    return z.object({
      order: z.number(),
      title: z.string(),
      headline: z.string(),
      subheadline: z.string().optional(),
      /** Voor Google (max. 170 tekens) */
      description: z.string().max(170),
      blocks: z.array(
        z.object({
          title: z.string(),
          vlak: z.enum(['wit', 'zand', 'mint', 'salie', 'grijs']),
          /** HTML */
          text: z.string(),
          image: foto.optional(),
          gallery: z.array(foto).default([]),
        }),
      ),
      cta: z.string(),
    });
  },
});

export const collections = { diensten };

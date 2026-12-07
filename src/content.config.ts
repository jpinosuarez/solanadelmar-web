import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localizedTextSchema = z.object({
  en: z.string().min(1),
  de: z.string().min(1),
});

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/portfolio' }),
  schema: ({ image }) =>
    z.object({
      id: z.string(),
      title: localizedTextSchema,
      category: z.enum(['biab', 'gellack', 'gel-x']),
      image: image(),
      alt: localizedTextSchema,
      technique: localizedTextSchema,
      estimatedDuration: z.string(),
      bookingHints: z.object({
        charlottenburg: localizedTextSchema,
        prenzlauerBerg: localizedTextSchema,
      }),
      aspectVariant: z.enum(['portrait', 'square', 'wide']).default('portrait'),
      featured: z.boolean().default(false),
      order: z.number().int().nonnegative(),
    }),
});

const testimonials = defineCollection({
  loader: file('src/content/testimonials/reviews.json'),
  schema: z.object({
    id: z.string(),
    clientName: z.string(),
    neighborhood: z.enum(['Charlottenburg', 'Prenzlauer Berg']),
    studioName: z.enum(['Bravas Nails', 'Unframed']),
    source: z.enum(['Google Maps', 'Treatwell']),
    rating: z.literal(5),
    serviceLabel: z.string(),
    quote: localizedTextSchema,
    featured: z.boolean().default(true),
    order: z.number().int().nonnegative(),
  }),
});

const faqs = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/faqs' }),
  schema: z.object({
    id: z.string(),
    order: z.number().int().nonnegative(),
    question: localizedTextSchema,
    answer: localizedTextSchema,
  }),
});

export const collections = { portfolio, testimonials, faqs };
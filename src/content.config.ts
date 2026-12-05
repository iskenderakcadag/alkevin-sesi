import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const md = (base: string) => glob({ pattern: '**/*.md', base: `./src/content/${base}` });

export const collections = {
  bulten: defineCollection({
    loader: md('bulten'),
    schema: z.object({
      baslik: z.string(),
      sayi: z.number(),
      tarih: z.coerce.date(),
      kapak: z.string().optional(),
      pdf: z.string().optional(),
      ozet: z.string().optional(),
    }),
  }),
  podcast: defineCollection({
    loader: md('podcast'),
    schema: z.object({
      baslik: z.string(),
      bolum: z.number(),
      tarih: z.coerce.date(),
      konuk: z.string().optional(),
      ozet: z.string().optional(),
      dinleBaglantisi: z.string().optional(),
      gomme: z.string().optional(),
    }),
  }),
  instagram: defineCollection({
    loader: md('instagram'),
    schema: z.object({
      baslik: z.string(),
      tarih: z.coerce.date(),
      gorsel: z.string().optional(),
      baglanti: z.string(),
    }),
  }),
  ekip: defineCollection({
    loader: md('ekip'),
    schema: z.object({
      ad: z.string(),
      gorev: z.string(),
      sira: z.number().default(100),
      foto: z.string().optional(),
    }),
  }),
};

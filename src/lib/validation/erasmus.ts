import { z } from 'zod';
import { MAX_GALLERY_IMAGES } from '@/lib/constants';
import { dateOnly, httpsUrl, mediaPath, optionalText, publishedAt, requiredText } from './common';

const nullable = <T extends z.ZodTypeAny>(schema: T) =>
  z.preprocess((v) => (v === '' || v === undefined ? null : v), schema.nullable());

export const erasmusInputSchema = z
  .object({
    title: requiredText(3, 160),
    summary: optionalText(400).default(null),
    description: requiredText(10, 20000),
    status: z.enum(['completed', 'visited'], { message: 'Изберете статус.' }),
    country: requiredText(2, 80),
    city: optionalText(80).default(null),
    partner_organization: optionalText(160).default(null),
    project_code: nullable(z.string().trim().regex(/^[A-Za-z0-9._\-/ ]{3,60}$/, 'Дозволени се букви, бројки и . _ - /')).default(null),
    start_date: nullable(dateOnly).default(null),
    end_date: nullable(dateOnly).default(null),
    participants_count: nullable(z.number().int('Мора да е цел број.').min(0).max(10000)).default(null),
    website_url: nullable(httpsUrl).default(null),
    cover_image_path: mediaPath('erasmus').nullable().default(null),
    gallery_paths: z
      .array(mediaPath('erasmus'))
      .max(MAX_GALLERY_IMAGES, `Највеќе ${MAX_GALLERY_IMAGES} слики во галеријата.`)
      .refine((arr) => new Set(arr).size === arr.length, 'Дупликат слики.')
      .default([]),
    published: z.boolean(),
    published_at: publishedAt.optional(),
  })
  .strict()
  .refine((v) => !v.start_date || !v.end_date || v.end_date >= v.start_date, {
    path: ['end_date'],
    message: 'Крајниот датум мора да биде по почетниот.',
  });

export type ErasmusInput = z.infer<typeof erasmusInputSchema>;

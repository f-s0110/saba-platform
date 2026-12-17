import { z } from 'zod';
import { mediaPath, optionalText, publishedAt, requiredText } from './common';

export const newsInputSchema = z
  .object({
    kind: z.enum(['news', 'activity'], { message: 'Изберете тип.' }),
    title: requiredText(3, 160),
    excerpt: optionalText(400).default(null),
    content: requiredText(10, 20000),
    cover_image_path: mediaPath('news').nullable().default(null),
    published: z.boolean(),
    published_at: publishedAt.optional(),
  })
  .strict();

export type NewsInput = z.infer<typeof newsInputSchema>;

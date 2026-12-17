import 'server-only';
import { createResourceHandlers } from '@/lib/admin/resource-handlers';
import { newsInputSchema } from '@/lib/validation/news';
import { erasmusInputSchema } from '@/lib/validation/erasmus';

export const newsHandlers = createResourceHandlers({
  table: 'news',
  schema: newsInputSchema,
  publicBase: '/news',
  imageColumns: { cover: 'cover_image_path' },
});

export const erasmusHandlers = createResourceHandlers({
  table: 'erasmus_projects',
  schema: erasmusInputSchema,
  publicBase: '/erasmus',
  imageColumns: { cover: 'cover_image_path', gallery: 'gallery_paths' },
});

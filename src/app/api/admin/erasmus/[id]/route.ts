import { withAdmin } from '@/lib/auth/guard';
import { erasmusHandlers } from '@/lib/admin/resources';

export const runtime = 'nodejs';
export const PUT = withAdmin<{ id: string }>((req, ctx) => erasmusHandlers.update(req, ctx));
export const PATCH = withAdmin<{ id: string }>((req, ctx) => erasmusHandlers.togglePublished(req, ctx));
export const DELETE = withAdmin<{ id: string }>((req, ctx) => erasmusHandlers.remove(req, ctx));

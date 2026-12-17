import { withAdmin } from '@/lib/auth/guard';
import { newsHandlers } from '@/lib/admin/resources';

export const runtime = 'nodejs';
export const PUT = withAdmin<{ id: string }>((req, ctx) => newsHandlers.update(req, ctx));
export const PATCH = withAdmin<{ id: string }>((req, ctx) => newsHandlers.togglePublished(req, ctx));
export const DELETE = withAdmin<{ id: string }>((req, ctx) => newsHandlers.remove(req, ctx));

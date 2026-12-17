import { withAdmin } from '@/lib/auth/guard';
import { erasmusHandlers } from '@/lib/admin/resources';

export const runtime = 'nodejs';
export const POST = withAdmin((req) => erasmusHandlers.create(req));

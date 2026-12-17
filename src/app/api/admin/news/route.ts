import { withAdmin } from '@/lib/auth/guard';
import { newsHandlers } from '@/lib/admin/resources';

export const runtime = 'nodejs';
export const POST = withAdmin((req) => newsHandlers.create(req));

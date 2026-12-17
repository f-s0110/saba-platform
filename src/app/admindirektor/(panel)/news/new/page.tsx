import NewsForm from '@/components/admin/NewsForm';
import { requireAdmin } from '@/lib/auth/guard';

export default async function NewNewsPage() {
  await requireAdmin();
  return <NewsForm />;
}

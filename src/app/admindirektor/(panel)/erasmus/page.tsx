import ResourceList from '@/components/admin/ResourceList';
import { STATUS_LABEL } from '@/components/site/ErasmusGrid';
import { requireAdmin } from '@/lib/auth/guard';
import { adminListErasmus } from '@/lib/content/admin-queries';
import { formatDate } from '@/lib/utils';

export default async function AdminErasmusPage() {
  await requireAdmin();
  const rows = (await adminListErasmus()).map((p) => ({
    id: p.id, title: p.title, subtitle: `${STATUS_LABEL[p.status]} • ${[p.city, p.country].filter(Boolean).join(', ')}`,
    date: formatDate(p.published_at), published: p.published,
  }));
  return <ResourceList resource="erasmus" heading="Еразмус проекти" newLabel="Нов проект" rows={rows} />;
}

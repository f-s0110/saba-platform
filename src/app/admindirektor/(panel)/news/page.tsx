import ResourceList from '@/components/admin/ResourceList';
import { KIND_LABEL } from '@/components/site/NewsBrowser';
import { requireAdmin } from '@/lib/auth/guard';
import { adminListNews } from '@/lib/content/admin-queries';
import { formatDate } from '@/lib/utils';

export default async function AdminNewsPage() {
  await requireAdmin();
  const rows = (await adminListNews()).map((n) => ({
    id: n.id, title: n.title, subtitle: KIND_LABEL[n.kind], date: formatDate(n.published_at), published: n.published,
  }));
  return <ResourceList resource="news" heading="Новости и дневни активности" newLabel="Нова објава" rows={rows} />;
}

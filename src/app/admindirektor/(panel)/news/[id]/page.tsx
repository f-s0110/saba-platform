import { notFound } from 'next/navigation';
import NewsForm from '@/components/admin/NewsForm';
import { requireAdmin } from '@/lib/auth/guard';
import { adminGetNews } from '@/lib/content/admin-queries';
import { uuid } from '@/lib/validation/common';

export default async function EditNewsPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = uuid.safeParse((await params).id);
  if (!id.success) notFound();
  const item = await adminGetNews(id.data);
  if (!item) notFound();
  return <NewsForm item={item} />;
}

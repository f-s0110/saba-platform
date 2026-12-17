import { notFound } from 'next/navigation';
import ErasmusForm from '@/components/admin/ErasmusForm';
import { requireAdmin } from '@/lib/auth/guard';
import { adminGetErasmus } from '@/lib/content/admin-queries';
import { uuid } from '@/lib/validation/common';

export default async function EditErasmusPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = uuid.safeParse((await params).id);
  if (!id.success) notFound();
  const item = await adminGetErasmus(id.data);
  if (!item) notFound();
  return <ErasmusForm item={item} />;
}

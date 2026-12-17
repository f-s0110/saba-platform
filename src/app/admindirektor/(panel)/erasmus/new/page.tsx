import ErasmusForm from '@/components/admin/ErasmusForm';
import { requireAdmin } from '@/lib/auth/guard';

export default async function NewErasmusPage() {
  await requireAdmin();
  return <ErasmusForm />;
}

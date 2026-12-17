import type { ReactNode } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import { requireAdmin } from '@/lib/auth/guard';

export default async function PanelLayout({ children }: { children: ReactNode }) {
  await requireAdmin(); // pages repeat this check: layouts are not re-run on client navigation
  return <AdminShell>{children}</AdminShell>;
}

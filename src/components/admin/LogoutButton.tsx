'use client';

import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { adminFetch } from '@/lib/admin/client-api';
import { ADMIN_ROUTE } from '@/lib/constants';
import { Button } from '@/components/ui/Button';

export default function LogoutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <Button variant="outline" size="sm" disabled={busy} onClick={async () => {
      setBusy(true);
      await adminFetch('/api/admin/logout', { method: 'POST' });
      router.replace(ADMIN_ROUTE);
      router.refresh();
    }}>
      <LogOut className="w-3.5 h-3.5" /><span>Одјава</span>
    </Button>
  );
}

'use client';

import { Eye, EyeOff, Loader2, Pencil, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { adminFetch } from '@/lib/admin/client-api';
import { ADMIN_ROUTE } from '@/lib/constants';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { cn } from '@/lib/utils';
import type { AdminResource } from '@/types';

export interface ListRow { id: string; title: string; subtitle: string; date: string; published: boolean }

interface Props { resource: AdminResource; heading: string; newLabel: string; rows: ListRow[] }

/** Table with publish toggle + confirmed delete, used for both News and Erasmus. */
export default function ResourceList({ resource, heading, newLabel, rows }: Props) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toDelete, setToDelete] = useState<ListRow | null>(null);
  const [error, setError] = useState<string | null>(null);
  const base = `${ADMIN_ROUTE}/${resource}`;

  const run = async (id: string, req: () => ReturnType<typeof adminFetch>) => {
    setBusyId(id);
    setError(null);
    const res = await req();
    setBusyId(null);
    if (!res.ok) { setError(res.error); return false; }
    router.refresh();
    return true;
  };

  const toggle = (row: ListRow) =>
    run(row.id, () => adminFetch(`/api/admin/${resource}/${row.id}`, { method: 'PATCH', json: { published: !row.published } }));

  const confirmDelete = async () => {
    if (!toDelete) return;
    const ok = await run(toDelete.id, () => adminFetch(`/api/admin/${resource}/${toDelete.id}`, { method: 'DELETE' }));
    if (ok) setToDelete(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl sm:text-2xl font-black text-[#271953]">{heading}</h1>
        <ButtonLink href={`${base}/new`}><Plus className="w-4 h-4" />{newLabel}</ButtonLink>
      </div>
      {error && <p role="alert" className="text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>}

      <div className="glass-card rounded-3xl overflow-hidden">
        {rows.length === 0 ? (
          <p className="p-10 text-center text-sm text-slate-500">Сè уште нема записи. Додадете го првиот.</p>
        ) : (
          <ul className="divide-y divide-[#271953]/10">
            {rows.map((row) => (
              <li key={row.id} className="p-4 sm:p-5 flex flex-wrap items-center gap-4">
                <div className="min-w-0 flex-1 space-y-1">
                  <Link href={`${base}/${row.id}`} className="block text-sm font-black text-[#271953] hover:text-[#0096C7] truncate">{row.title}</Link>
                  <p className="text-[11px] font-semibold text-slate-500">{row.subtitle} • {row.date}</p>
                </div>
                <span className={cn('px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase', row.published ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700')}>
                  {row.published ? 'Објавено' : 'Нацрт'}
                </span>
                <div className="flex items-center gap-1.5">
                  {busyId === row.id && <Loader2 className="w-4 h-4 animate-spin text-[#0096C7]" />}
                  <Button variant="outline" size="sm" disabled={busyId === row.id} onClick={() => void toggle(row)} aria-label={row.published ? 'Тргни од јавно' : 'Објави'}>
                    {row.published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </Button>
                  <ButtonLink href={`${base}/${row.id}`} variant="outline" size="sm" aria-label="Уреди"><Pencil className="w-3.5 h-3.5" /></ButtonLink>
                  <Button variant="outline" size="sm" disabled={busyId === row.id} onClick={() => setToDelete(row)} aria-label="Избриши" className="hover:!bg-red-600 hover:!text-white"><Trash2 className="w-3.5 h-3.5" /></Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Modal open={toDelete !== null} onClose={() => busyId === null && setToDelete(null)} className="max-w-md">
        <div className="space-y-4 pr-6">
          <h2 className="text-lg font-black text-[#271953]">Избриши запис?</h2>
          <p className="text-sm text-slate-600">„{toDelete?.title}“ и неговите слики ќе бидат трајно избришани. Ова не може да се врати.</p>
          <div className="flex justify-end gap-3">
            <Button variant="outline" size="sm" onClick={() => setToDelete(null)} disabled={busyId !== null}>Откажи</Button>
            <Button variant="danger" size="sm" onClick={() => void confirmDelete()} disabled={busyId !== null}>
              {busyId !== null ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}Избриши
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

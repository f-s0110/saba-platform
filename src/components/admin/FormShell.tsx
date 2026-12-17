import Link from 'next/link';
import { Loader2, Save } from 'lucide-react';
import type { FormEvent, ReactNode } from 'react';
import { Button } from '@/components/ui/Button';

interface Props { title: string; backHref: string; saving: boolean; error: string | null; onSubmit: () => void; children: ReactNode }

/** Page chrome shared by the News and Erasmus editors. */
export default function FormShell({ title, backHref, saving, error, onSubmit, children }: Props) {
  const handle = (e: FormEvent) => { e.preventDefault(); onSubmit(); };
  return (
    <form onSubmit={handle} className="glass-card rounded-[2rem] p-6 sm:p-8 space-y-6" noValidate>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl sm:text-2xl font-black text-[#271953]">{title}</h1>
        <Link href={backHref} className="text-xs font-bold text-slate-500 hover:text-[#271953]">← Назад</Link>
      </div>
      {error && <p role="alert" className="text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>}
      {children}
      <div className="flex justify-end gap-3 pt-2 border-t border-[#271953]/10">
        <Link href={backHref} className="px-5 py-3 rounded-xl text-xs font-extrabold text-[#271953] bg-white/80 border border-[#271953]/15 hover:bg-white">Откажи</Link>
        <Button type="submit" disabled={saving}>{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}<span>Зачувај</span></Button>
      </div>
    </form>
  );
}

export function PublishToggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/80 border border-[#271953]/10 cursor-pointer">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 w-4 h-4 accent-[#0096C7]" />
      <span className="text-xs"><strong className="text-[#271953]">Објави јавно</strong><br /><span className="text-slate-500">Непотврдено = нацрт, видлив само за вас.</span></span>
    </label>
  );
}

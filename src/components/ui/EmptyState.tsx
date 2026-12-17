import type { LucideIcon } from 'lucide-react';

export function EmptyState({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="glass-card rounded-3xl p-10 text-center space-y-3 max-w-xl mx-auto">
      <div className="w-14 h-14 rounded-2xl bg-[#E0F4FC] text-[#0096C7] mx-auto flex items-center justify-center"><Icon className="w-7 h-7" /></div>
      <h3 className="text-lg font-black text-[#271953]">{title}</h3>
      <p className="text-sm text-slate-600">{text}</p>
    </div>
  );
}

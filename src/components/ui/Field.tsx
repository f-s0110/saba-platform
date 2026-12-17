import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export const inputClass =
  'w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-[#271953]/15 text-xs text-[#271953] focus:outline-none focus:border-[#0096C7] disabled:opacity-60';

interface FieldProps { label: ReactNode; htmlFor?: string; error?: string; hint?: ReactNode; className?: string; children: ReactNode }

/** Label + control + inline error. Used by the enrollment form and every admin form. */
export function Field({ label, htmlFor, error, hint, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="block text-[11px] font-extrabold text-[#271953] mb-1">{label}</label>
      {children}
      {hint && !error && <p className="mt-1 text-[10px] text-slate-500">{hint}</p>}
      {error && <p role="alert" className="mt-1 text-[11px] font-semibold text-red-600">{error}</p>}
    </div>
  );
}

export function TextInput({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(inputClass, className)} {...rest} />;
}
export function TextArea({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(inputClass, 'leading-relaxed', className)} {...rest} />;
}
export function SelectInput({ className, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(inputClass, 'font-semibold', className)} {...rest} />;
}

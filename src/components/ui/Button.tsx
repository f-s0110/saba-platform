import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type ButtonVariant = 'gradient' | 'dark' | 'glass' | 'outline' | 'danger' | 'soft';
export type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANTS: Record<ButtonVariant, string> = {
  gradient: 'bg-gradient-to-r from-[#271953] to-[#0096C7] text-white shadow-lg shadow-[#0096C7]/25 hover:opacity-95 hover:scale-[1.02]',
  dark: 'bg-[#271953] hover:bg-[#35236e] text-white shadow-md',
  glass: 'glass-card glass-card-hover text-[#271953]',
  outline: 'bg-white/80 hover:bg-white border border-[#271953]/15 text-[#271953]',
  soft: 'bg-[#271953]/5 hover:bg-[#271953] text-[#271953] hover:text-white',
  danger: 'bg-red-600 hover:bg-red-700 text-white',
};
const SIZES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 rounded-xl text-xs',
  md: 'px-5 py-3 rounded-xl text-xs sm:text-sm',
  lg: 'px-7 py-4 rounded-2xl text-sm',
};

export function buttonClass(variant: ButtonVariant = 'gradient', size: ButtonSize = 'md', extra?: string) {
  return cn(
    'inline-flex items-center justify-center gap-2 font-extrabold transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100',
    VARIANTS[variant],
    SIZES[size],
    extra,
  );
}

interface CommonProps { variant?: ButtonVariant; size?: ButtonSize; className?: string; children: ReactNode }

export function Button({ variant, size, className, children, type = 'button', ...rest }: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({ variant, size, className, children, href, ...rest }: CommonProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}

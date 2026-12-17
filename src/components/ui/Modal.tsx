'use client';

import { X } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Props { open: boolean; onClose: () => void; children: ReactNode; className?: string; closeLabel?: string }

/** Accessible overlay dialog (Esc to close, body scroll lock, click backdrop to dismiss). */
export function Modal({ open, onClose, children, className, closeLabel = 'Затвори' }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-[#271953]/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div role="dialog" aria-modal="true" className={cn('glass-card bg-white/95 rounded-[2rem] w-full p-6 sm:p-8 relative animate-fade-up my-8', className ?? 'max-w-2xl')}>
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#271953]/10 hover:bg-[#271953] text-[#271953] hover:text-white flex items-center justify-center transition-colors"
          aria-label={closeLabel}
        >
          <X className="w-5 h-5" />
        </button>
        {children}
      </div>
    </div>
  );
}

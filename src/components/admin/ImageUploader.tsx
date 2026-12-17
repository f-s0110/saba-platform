'use client';

import { ImageIcon, Loader2, Upload, X } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { adminFetch } from '@/lib/admin/client-api';
import { ALLOWED_IMAGE_EXT, MAX_IMAGE_MB, type UploadScope } from '@/lib/constants';
import { exceedsLimit, prepareImage } from '@/lib/uploads/compress-client';
import { Button } from '@/components/ui/Button';
import type { MediaImage } from '@/types';

interface Props {
  scope: UploadScope;
  label: string;
  value: MediaImage[];
  onChange: (images: MediaImage[]) => void;
  /** Called with every path uploaded during this editing session (so abandoned ones can be cleaned up). */
  onUploaded: (path: string) => void;
  max?: number;
  error?: string;
}

export default function ImageUploader({ scope, label, value, onChange, onUploaded, max = 1, error }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const canAdd = value.length < max;

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setBusy(true);
    setMessage(null);
    let next = [...value];
    for (const original of Array.from(files).slice(0, max - value.length)) {
      const file = await prepareImage(original);
      if (exceedsLimit(file)) { setMessage(`„${original.name}“ е преголема (максимум ${MAX_IMAGE_MB} MB).`); continue; }
      const body = new FormData();
      body.set('scope', scope);
      body.set('file', file);
      const res = await adminFetch<MediaImage>('/api/admin/upload', { method: 'POST', body });
      if (!res.ok || !res.data) { setMessage(res.error); continue; }
      onUploaded(res.data.path);
      next = max === 1 ? [res.data] : [...next, res.data];
      onChange(next);
    }
    setBusy(false);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="space-y-2">
      <span className="block text-[11px] font-extrabold text-[#271953]">{label}</span>
      <div className="flex flex-wrap gap-3">
        {value.map((img) => (
          <div key={img.path} className="relative w-28 h-24 rounded-xl overflow-hidden border border-[#271953]/15 bg-white">
            <Image src={img.url} alt="" fill sizes="112px" className="object-cover" />
            <button type="button" aria-label="Отстрани слика" onClick={() => onChange(value.filter((v) => v.path !== img.path))}
              className="absolute top-1 right-1 w-6 h-6 rounded-full bg-[#271953]/80 hover:bg-red-600 text-white flex items-center justify-center"><X className="w-3.5 h-3.5" /></button>
          </div>
        ))}
        {value.length === 0 && (
          <div className="w-28 h-24 rounded-xl border border-dashed border-[#271953]/25 flex items-center justify-center text-[#271953]/30"><ImageIcon className="w-7 h-7" /></div>
        )}
      </div>
      {canAdd && (
        <>
          <input ref={inputRef} type="file" hidden multiple={max > 1} accept="image/jpeg,image/png,image/webp"
            onChange={(e) => void handleFiles(e.target.files)} />
          <Button variant="outline" size="sm" disabled={busy} onClick={() => inputRef.current?.click()}>
            {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
            <span>{busy ? 'Се качува…' : value.length ? 'Додади слика' : 'Избери слика'}</span>
          </Button>
        </>
      )}
      <p className="text-[10px] text-slate-500">{ALLOWED_IMAGE_EXT.filter((e) => e !== 'jpeg').join(', ').toUpperCase()} • до {MAX_IMAGE_MB} MB{max > 1 ? ` • најмногу ${max} слики` : ''}</p>
      {(message || error) && <p role="alert" className="text-[11px] font-semibold text-red-600">{message ?? error}</p>}
    </div>
  );
}

'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { adminFetch } from '@/lib/admin/client-api';
import { ADMIN_ROUTE } from '@/lib/constants';
import type { AdminResource } from '@/types';

/**
 * Shared save/error/cleanup logic for the News and Erasmus forms.
 * Images uploaded in this session but not saved are deleted when the form is abandoned.
 */
export function useEntityForm(resource: AdminResource, id: string | null) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({});
  const uploaded = useRef<Set<string>>(new Set());
  const saved = useRef(false);

  const trackUpload = useCallback((path: string) => { uploaded.current.add(path); }, []);

  useEffect(() => {
    const ref = uploaded;
    return () => {
      if (saved.current || ref.current.size === 0) return;
      void adminFetch('/api/admin/upload', { method: 'DELETE', json: { paths: [...ref.current].slice(0, 12) } });
    };
  }, []);

  const save = async (payload: unknown, keepPaths: string[]) => {
    setSaving(true);
    setError(null);
    setFields({});
    const res = await adminFetch(`/api/admin/${resource}${id ? `/${id}` : ''}`, { method: id ? 'PUT' : 'POST', json: payload });
    if (!res.ok) {
      setError(res.error);
      setFields(res.fields);
      setSaving(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    saved.current = true;
    // Uploaded during this session but removed before saving -> delete from storage.
    const orphans = [...uploaded.current].filter((p) => !keepPaths.includes(p));
    if (orphans.length) void adminFetch('/api/admin/upload', { method: 'DELETE', json: { paths: orphans.slice(0, 12) } });
    router.push(`${ADMIN_ROUTE}/${resource}`);
    router.refresh();
  };

  return { save, saving, error, fields, trackUpload };
}

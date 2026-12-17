'use client';

import { Loader2, Lock } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { adminFetch } from '@/lib/admin/client-api';
import { ADMIN_ROUTE } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { Field, TextInput } from '@/components/ui/Field';

export default function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const res = await adminFetch(`/api/admin/login`, { method: 'POST', json: { username, password } });
    if (res.ok) {
      setPassword('');
      router.replace(`${ADMIN_ROUTE}/dashboard`);
      router.refresh();
      return;
    }
    setPassword('');
    setError(res.error);
    setBusy(false);
  };

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <Field label="Корисничко име" htmlFor="username">
        <TextInput id="username" name="username" autoComplete="username" required maxLength={64} value={username} onChange={(e) => setUsername(e.target.value)} />
      </Field>
      <Field label="Лозинка" htmlFor="password">
        <TextInput id="password" name="password" type="password" autoComplete="current-password" required maxLength={256} value={password} onChange={(e) => setPassword(e.target.value)} />
      </Field>
      {error && <p role="alert" className="text-xs font-bold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">{error}</p>}
      <Button type="submit" size="lg" className="w-full !rounded-2xl" disabled={busy || !username || !password}>
        {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}<span>Најави се</span>
      </Button>
    </form>
  );
}

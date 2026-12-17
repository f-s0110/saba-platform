import { Lock } from 'lucide-react';
import { redirect } from 'next/navigation';
import LoginForm from '@/components/admin/LoginForm';
import SabaLogo from '@/components/site/SabaLogo';
import { getSession } from '@/lib/auth/session';
import { ADMIN_ROUTE } from '@/lib/constants';

export default async function AdminLoginPage() {
  if (await getSession()) redirect(`${ADMIN_ROUTE}/dashboard`);
  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'linear-gradient(135deg, #F4F7FB 0%, #E0F4FC 50%, #F4F7FB 100%)' }}>
      <div className="glass-card rounded-[2rem] p-8 sm:p-10 w-full max-w-md space-y-6">
        <SabaLogo />
        <div className="space-y-1">
          <h1 className="text-xl font-black text-[#271953] flex items-center gap-2"><Lock className="w-5 h-5 text-[#0096C7]" />Администрација</h1>
          <p className="text-xs text-slate-600">Најавете се за да управувате со новости и Еразмус проекти.</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}

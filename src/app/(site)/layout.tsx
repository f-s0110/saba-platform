import type { ReactNode } from 'react';
import AiAssistantPopup from '@/components/site/AiAssistantPopup';
import Footer from '@/components/site/Footer';
import Navbar from '@/components/site/Navbar';
import SiteProvider from '@/components/site/SiteProvider';

/** Shell of every public page: nav, footer, floating assistant and the global enrollment dialog. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <SiteProvider>
      <div className="min-h-screen text-[#271953] font-sans selection:bg-[#0096C7] selection:text-white relative"
        style={{ background: 'linear-gradient(135deg, #F4F7FB 0%, #E0F4FC 45%, #F4F7FB 80%, #E8EEF9 100%)' }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <AiAssistantPopup />
      </div>
    </SiteProvider>
  );
}

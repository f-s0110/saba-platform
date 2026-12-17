'use client';

import { Modal } from '@/components/ui/Modal';
import EnrollmentForm from './EnrollmentForm';
import { useSite } from './SiteProvider';

/** Global enrollment dialog, available from every public page. */
export default function EnrollmentModal() {
  const { enroll, closeEnroll } = useSite();
  return (
    <Modal open={enroll.open} onClose={closeEnroll}>
      <div className="mb-5 pr-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0096C7]">Приватно средно училиште САБА</span>
          <span className="px-2.5 py-0.5 rounded-full bg-[#E0F4FC] text-[#271953] text-[10px] font-bold">Пон – Пет: 08:00 – 16:00</span>
        </div>
        <h3 className="text-2xl font-black text-[#271953] mt-1">Пријава за упис и информативна средба</h3>
      </div>
      <EnrollmentForm initialTrack={enroll.track} initialCity={enroll.city} onClose={closeEnroll} />
    </Modal>
  );
}

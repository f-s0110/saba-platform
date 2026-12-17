import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="py-28 text-center space-y-5 px-4">
      <p className="text-xs font-extrabold uppercase tracking-wider text-[#0096C7]">404</p>
      <h1 className="text-3xl sm:text-4xl font-black text-[#271953]">Страницата не е пронајдена</h1>
      <p className="text-sm text-slate-600">Содржината можеби е отстранета или адресата е погрешна.</p>
      <ButtonLink href="/" size="lg">Назад на почетна</ButtonLink>
    </section>
  );
}

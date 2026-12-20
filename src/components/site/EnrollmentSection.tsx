'use client';

import { CheckCircle2, CheckSquare } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { TRACKS_DATA } from '@/data/tracks';
import type { EnrollmentForm as FormState } from '@/types';
import { Field, SelectInput, TextInput } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';

const TIME_SLOTS = ['Пон - Пет: 08:30 - 11:00', 'Пон - Пет: 11:00 - 13:30', 'Пон - Пет: 13:30 - 15:45'];

interface Props { initialTrack?: string; initialCity?: string; onClose?: () => void }

export default function EnrollmentForm({ initialTrack = 'informatics', initialCity = 'Скопје', onClose }: Props) {
    const [form, setForm] = useState<FormState>({
        parentName: '', studentName: '', phone: '', email: '',
        currentGrade: '9-то одделение (Упис во I година)',
        track: initialTrack || 'informatics',
        city: initialCity || 'Скопје',
        contactMethod: 'Средба во училиште',
        preferredTime: TIME_SLOTS[0]!,
    });
    const [submitted, setSubmitted] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState('');
    const [honeypot, setHoneypot] = useState('');

    useEffect(() => {
        if (initialTrack) setForm((p) => ({ ...p, track: initialTrack }));
        if (initialCity) setForm((p) => ({ ...p, city: initialCity }));
    }, [initialTrack, initialCity]);

    const set = <K extends keyof FormState>(key: K) => (value: FormState[K]) => setForm((p) => ({ ...p, [key]: value }));
    const selectedTrack = TRACKS_DATA.find((t) => t.id === form.track) ?? TRACKS_DATA[0]!;

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (sending) return;
        setSending(true);
        setError('');

        try {
            const res = await fetch('/api/enrollment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...form, website: honeypot }),
            });
            if (!res.ok) throw new Error('Request failed');
            setSubmitted(true);
        } catch {
            setError('Пријавата не беше испратена. Ве молиме обидете се повторно или контактирајте не директно по телефон.');
        } finally {
            setSending(false);
        }
    };

    if (submitted) {
        return (
            <div className="text-center py-6 space-y-5 animate-fade-up">
                <div className="w-16 h-16 rounded-full bg-[#E0F4FC] text-[#0096C7] mx-auto flex items-center justify-center border border-[#0096C7]/30"><CheckCircle2 className="w-9 h-9" /></div>
                <div className="space-y-1.5">
                    <span className="px-3 py-1 rounded-full bg-[#271953] text-white text-[10px] font-extrabold uppercase">Потврда за електронска пријава</span>
                    <h3 className="text-2xl font-black text-[#271953] pt-1">Вашата пријава е успешно примена!</h3>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                        Одговорното лице за уписи во <strong>САБА ({form.city})</strong> доби известување и ќе ве контактира преку <strong>{form.contactMethod}</strong> во избраниот термин.
                    </p>
                </div>
                <div className="max-w-md mx-auto p-4 rounded-2xl bg-[#F4F7FB] border border-[#271953]/12 text-left text-xs space-y-2">
                    <SummaryRow label="Родител:" value={form.parentName} />
                    <SummaryRow label="Ученик:" value={`${form.studentName} (${form.currentGrade.split(' ')[0]})`} />
                    <SummaryRow label="Избрана насока:" value={selectedTrack.shortName} accent />
                    <SummaryRow label="Кампус и термин:" value={`${form.city} • ${form.preferredTime}`} />
                </div>
                <div className="flex justify-center gap-3 pt-2">
                    <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>Нова пријава</Button>
                    {onClose && <Button variant="dark" size="sm" onClick={onClose}>Затвори</Button>}
                </div>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4 relative">
            {/* Honeypot – hidden from humans, bots fill it */}
            <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="absolute left-[-9999px] h-0 w-0 opacity-0"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <Field label="Име и презиме на родител *" htmlFor="parentName">
                    <TextInput id="parentName" required maxLength={120} placeholder="пр. Александар Петровски" value={form.parentName} onChange={(e) => set('parentName')(e.target.value)} />
                </Field>
                <Field label="Име или иницијали на ученик *" htmlFor="studentName">
                    <TextInput id="studentName" required maxLength={120} placeholder="пр. Марко П." value={form.studentName} onChange={(e) => set('studentName')(e.target.value)} />
                </Field>
                <Field label="Телефонски број *" htmlFor="phone">
                    <TextInput id="phone" type="tel" required maxLength={30} placeholder="07X / XXX - XXX" value={form.phone} onChange={(e) => set('phone')(e.target.value)} />
                </Field>
                <Field label="Е-пошта *" htmlFor="email">
                    <TextInput id="email" type="email" required maxLength={160} placeholder="roditel@email.com" value={form.email} onChange={(e) => set('email')(e.target.value)} />
                </Field>
                <Field label="Тековно одделение / статус" htmlFor="grade">
                    <SelectInput id="grade" value={form.currentGrade} onChange={(e) => set('currentGrade')(e.target.value)}>
                        <option>9-то одделение (Упис во I година)</option>
                        <option>8-мо одделение (Рана информираност)</option>
                        <option>Трансфер од друго средно училиште</option>
                    </SelectInput>
                </Field>
                <Field label="Избрана насока" htmlFor="track">
                    <SelectInput id="track" value={form.track} onChange={(e) => set('track')(e.target.value)}>
                        {TRACKS_DATA.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
                    </SelectInput>
                </Field>
                <Field label="Град / Кампус" htmlFor="city">
                    <SelectInput id="city" value={form.city} onChange={(e) => set('city')(e.target.value)}>
                        <option value="Скопје">Скопје</option>
                        <option value="Штип">Штип</option>
                        <option value="Битола">Битола</option>
                        <option value="Онлајн настава">Онлајн настава</option>
                    </SelectInput>
                </Field>
                <Field label="Посакуван начин на контакт" htmlFor="contact">
                    <SelectInput id="contact" value={form.contactMethod} onChange={(e) => set('contactMethod')(e.target.value)}>
                        <option>Средба во училиште</option>
                        <option>Телефонски повик</option>
                        <option>Viber / WhatsApp</option>
                        <option>Е-пошта</option>
                    </SelectInput>
                </Field>
            </div>

            <div>
                <div className="flex items-center justify-between mb-1">
                    <span className="block text-[11px] font-extrabold text-[#271953]">Избор на термин за контакт / посета</span>
                    <span className="text-[10px] font-bold text-[#0096C7]">Работно време: Пон - Пет (08:00 - 16:00)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => (
                        <button
                            type="button"
                            key={slot}
                            onClick={() => set('preferredTime')(slot)}
                            className={`p-2.5 rounded-xl text-[11px] font-bold border text-center transition-all ${
                                form.preferredTime === slot ? 'bg-[#271953] text-white border-[#271953]' : 'bg-white/80 text-[#271953] border-[#271953]/15 hover:border-[#0096C7]'
                            }`}
                        >
                            {slot}
                        </button>
                    ))}
                </div>
            </div>

            {error && (
                <p role="alert" className="text-xs font-bold text-red-600 bg-red-50 border border-red-200 rounded-xl p-3">{error}</p>
            )}

            <Button type="submit" size="lg" disabled={sending} className="w-full !text-xs sm:!text-sm !rounded-2xl">
                <CheckSquare className="w-4 h-4" />
                <span>{sending ? 'Се испраќа...' : 'Поднеси електронска пријава и закажи термин'}</span>
            </Button>
        </form>
    );
}

function SummaryRow({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
    return (
        <div className="flex justify-between gap-3">
            <span className="text-slate-500">{label}</span>
            <strong className={accent ? 'text-[#0096C7]' : 'text-[#271953]'}>{value}</strong>
        </div>
    );
}
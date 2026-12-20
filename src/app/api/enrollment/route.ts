import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { TRACKS_DATA } from '@/data/tracks';

export const runtime = 'nodejs';

const SKOPJE = ['info@saba.edu.mk', 'angela@saba.edu.mk', 'magdalenamagde2703@gmail.com'];

const RECIPIENTS: Record<string, string[]> = {
    'Скопје': SKOPJE,
    'Штип': ['infostip@saba.edu.mk'],
    'Битола': ['infobt@saba.edu.mk'],
    'Онлајн настава': SKOPJE, // no address was given, so it goes to Skopje
};

const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
    let body: Record<string, unknown>;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    if (str(body.website, 50)) return NextResponse.json({ ok: true }); // honeypot

    const d = {
        parentName: str(body.parentName, 120),
        studentName: str(body.studentName, 120),
        phone: str(body.phone, 30),
        email: str(body.email, 160),
        currentGrade: str(body.currentGrade, 100),
        track: str(body.track, 50),
        city: str(body.city, 50),
        contactMethod: str(body.contactMethod, 50),
        preferredTime: str(body.preferredTime, 60),
    };

    const to = RECIPIENTS[d.city];
    if (!d.parentName || !d.studentName || !d.phone || !/^\S+@\S+\.\S+$/.test(d.email) || !to) {
        return NextResponse.json({ error: 'Invalid fields' }, { status: 400 });
    }

    const trackName = TRACKS_DATA.find((t) => t.id === d.track)?.title ?? d.track;

    const rows: [string, string][] = [
        ['Родител', d.parentName],
        ['Ученик', d.studentName],
        ['Телефон', d.phone],
        ['Е-пошта', d.email],
        ['Тековно одделение', d.currentGrade],
        ['Избрана насока', trackName],
        ['Кампус', d.city],
        ['Начин на контакт', d.contactMethod],
        ['Термин', d.preferredTime],
    ];

    const html = `<h2>Нова пријава – САБА ${esc(d.city)}</h2><table cellpadding="8" style="border-collapse:collapse;font-family:Arial">${rows
        .map(([k, v]) => `<tr><td style="border:1px solid #ddd;background:#f4f7fb"><b>${k}</b></td><td style="border:1px solid #ddd">${esc(v)}</td></tr>`)
        .join('')}</table>`;

    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
        });

        await transporter.sendMail({
            from: `САБА Пријави <${process.env.GMAIL_USER}>`,
            to,
            replyTo: d.email,
            subject: `Нова пријава: ${d.studentName} – ${trackName} (${d.city})`,
            text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
            html,
        });

        return NextResponse.json({ ok: true });
    } catch (err) {
        console.error('Enrollment email failed:', err);
        return NextResponse.json({ error: 'Email failed' }, { status: 500 });
    }
}
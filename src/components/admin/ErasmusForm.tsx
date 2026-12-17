'use client';

import { useState } from 'react';
import { ADMIN_ROUTE, MAX_GALLERY_IMAGES } from '@/lib/constants';
import { Field, SelectInput, TextArea, TextInput } from '@/components/ui/Field';
import type { ErasmusItem, ErasmusStatus, MediaImage } from '@/types';
import FormShell, { PublishToggle } from './FormShell';
import ImageUploader from './ImageUploader';
import { useEntityForm } from './useEntityForm';

export default function ErasmusForm({ item }: { item?: ErasmusItem }) {
  const { save, saving, error, fields, trackUpload } = useEntityForm('erasmus', item?.id ?? null);
  const [v, setV] = useState({
    title: item?.title ?? '',
    summary: item?.summary ?? '',
    description: item?.description ?? '',
    status: (item?.status ?? 'completed') as ErasmusStatus,
    country: item?.country ?? '',
    city: item?.city ?? '',
    partner: item?.partner_organization ?? '',
    code: item?.project_code ?? '',
    start: item?.start_date ?? '',
    end: item?.end_date ?? '',
    participants: item?.participants_count != null ? String(item.participants_count) : '',
    website: item?.website_url ?? '',
    published: item?.published ?? false,
  });
  const [cover, setCover] = useState<MediaImage[]>(item?.cover ? [item.cover] : []);
  const [gallery, setGallery] = useState<MediaImage[]>(item?.gallery ?? []);
  const set = <K extends keyof typeof v>(k: K) => (value: (typeof v)[K]) => setV((p) => ({ ...p, [k]: value }));

  const submit = () =>
    save(
      {
        title: v.title, summary: v.summary, description: v.description, status: v.status, country: v.country, city: v.city,
        partner_organization: v.partner, project_code: v.code, start_date: v.start, end_date: v.end,
        participants_count: v.participants === '' ? null : Number(v.participants),
        website_url: v.website, cover_image_path: cover[0]?.path ?? null, gallery_paths: gallery.map((g) => g.path), published: v.published,
      },
      [...cover, ...gallery].map((i) => i.path),
    );

  return (
    <FormShell title={item ? 'Уреди Еразмус проект' : 'Нов Еразмус проект'} backHref={`${ADMIN_ROUTE}/erasmus`} saving={saving} error={error} onSubmit={submit}>
      <Field label="Наслов на проектот *" htmlFor="title" error={fields.title}>
        <TextInput id="title" value={v.title} maxLength={160} onChange={(e) => set('title')(e.target.value)} />
      </Field>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Field label="Статус *" htmlFor="status" error={fields.status}>
          <SelectInput id="status" value={v.status} onChange={(e) => set('status')(e.target.value as ErasmusStatus)}>
            <option value="completed">Завршен проект</option>
            <option value="visited">Посетен</option>
          </SelectInput>
        </Field>
        <Field label="Држава *" htmlFor="country" error={fields.country}><TextInput id="country" value={v.country} maxLength={80} onChange={(e) => set('country')(e.target.value)} /></Field>
        <Field label="Град" htmlFor="city" error={fields.city}><TextInput id="city" value={v.city} maxLength={80} onChange={(e) => set('city')(e.target.value)} /></Field>
        <Field label="Почеток" htmlFor="start" error={fields.start_date}><TextInput id="start" type="date" value={v.start} onChange={(e) => set('start')(e.target.value)} /></Field>
        <Field label="Крај" htmlFor="end" error={fields.end_date}><TextInput id="end" type="date" value={v.end} onChange={(e) => set('end')(e.target.value)} /></Field>
        <Field label="Број на учесници" htmlFor="participants" error={fields.participants_count}><TextInput id="participants" type="number" min={0} max={10000} value={v.participants} onChange={(e) => set('participants')(e.target.value)} /></Field>
        <Field label="Партнерска организација" htmlFor="partner" error={fields.partner_organization} className="sm:col-span-2"><TextInput id="partner" value={v.partner} maxLength={160} onChange={(e) => set('partner')(e.target.value)} /></Field>
        <Field label="Код на проект" htmlFor="code" error={fields.project_code}><TextInput id="code" value={v.code} maxLength={60} onChange={(e) => set('code')(e.target.value)} /></Field>
      </div>
      <Field label="Веб-страница (https://…)" htmlFor="website" error={fields.website_url}><TextInput id="website" type="url" value={v.website} maxLength={300} onChange={(e) => set('website')(e.target.value)} /></Field>
      <Field label="Кратко резиме (за картичката)" htmlFor="summary" error={fields.summary}><TextArea id="summary" rows={2} maxLength={400} value={v.summary} onChange={(e) => set('summary')(e.target.value)} /></Field>
      <Field label="Опис *" htmlFor="description" error={fields.description} hint="Празен ред = нов параграф. HTML не е поддржан."><TextArea id="description" rows={10} maxLength={20000} value={v.description} onChange={(e) => set('description')(e.target.value)} /></Field>
      <ImageUploader scope="erasmus" label="Насловна слика" value={cover} onChange={setCover} onUploaded={trackUpload} error={fields.cover_image_path} />
      <ImageUploader scope="erasmus" label="Галерија" value={gallery} onChange={setGallery} onUploaded={trackUpload} max={MAX_GALLERY_IMAGES} error={fields.gallery_paths} />
      <PublishToggle checked={v.published} onChange={set('published')} />
    </FormShell>
  );
}

'use client';

import { useState } from 'react';
import { ADMIN_ROUTE } from '@/lib/constants';
import { Field, SelectInput, TextArea, TextInput } from '@/components/ui/Field';
import type { MediaImage, NewsItem, NewsKind } from '@/types';
import FormShell, { PublishToggle } from './FormShell';
import ImageUploader from './ImageUploader';
import { useEntityForm } from './useEntityForm';

const toDateInput = (iso?: string) => (iso ? iso.slice(0, 10) : new Date().toISOString().slice(0, 10));

export default function NewsForm({ item }: { item?: NewsItem }) {
  const { save, saving, error, fields, trackUpload } = useEntityForm('news', item?.id ?? null);
  const [kind, setKind] = useState<NewsKind>(item?.kind ?? 'news');
  const [title, setTitle] = useState(item?.title ?? '');
  const [excerpt, setExcerpt] = useState(item?.excerpt ?? '');
  const [content, setContent] = useState(item?.content ?? '');
  const [cover, setCover] = useState<MediaImage[]>(item?.cover ? [item.cover] : []);
  const [published, setPublished] = useState(item?.published ?? false);
  const [date, setDate] = useState(toDateInput(item?.published_at));

  const submit = () =>
    save(
      { kind, title, excerpt, content, cover_image_path: cover[0]?.path ?? null, published, published_at: date || undefined },
      cover.map((c) => c.path),
    );

  return (
    <FormShell title={item ? 'Уреди објава' : 'Нова објава'} backHref={`${ADMIN_ROUTE}/news`} saving={saving} error={error} onSubmit={submit}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Field label="Тип *" htmlFor="kind" error={fields.kind}>
          <SelectInput id="kind" value={kind} onChange={(e) => setKind(e.target.value as NewsKind)}>
            <option value="news">Новост</option>
            <option value="activity">Дневна активност</option>
          </SelectInput>
        </Field>
        <Field label="Датум на објава" htmlFor="date" error={fields.published_at} className="sm:col-span-1">
          <TextInput id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </Field>
      </div>
      <Field label="Наслов *" htmlFor="title" error={fields.title}>
        <TextInput id="title" value={title} maxLength={160} onChange={(e) => setTitle(e.target.value)} />
      </Field>
      <Field label="Краток опис (за картичката)" htmlFor="excerpt" error={fields.excerpt} hint="Ако е празно, се користи почетокот на текстот.">
        <TextArea id="excerpt" rows={2} value={excerpt} maxLength={400} onChange={(e) => setExcerpt(e.target.value)} />
      </Field>
      <Field label="Содржина *" htmlFor="content" error={fields.content} hint="Празен ред = нов параграф. HTML не е поддржан.">
        <TextArea id="content" rows={12} value={content} maxLength={20000} onChange={(e) => setContent(e.target.value)} />
      </Field>
      <ImageUploader scope="news" label="Насловна слика" value={cover} onChange={setCover} onUploaded={trackUpload} error={fields.cover_image_path} />
      <PublishToggle checked={published} onChange={setPublished} />
    </FormShell>
  );
}

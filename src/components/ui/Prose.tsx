/** Renders admin-written plain text as paragraphs. React escapes everything, so no HTML can be injected. */
export function Prose({ text }: { text: string }) {
  const paragraphs = text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return (
    <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
      {paragraphs.map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>)}
    </div>
  );
}

export function SectionHeading({ eyebrow, title, action }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">{eyebrow}</p> : null}
        <h2 className="mt-2 font-display text-xl font-bold text-ink sm:text-2xl">{title}</h2>
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}

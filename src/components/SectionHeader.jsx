export const SectionHeader = ({ eyebrow, title, description, align = 'left' }) => {
  const alignClasses =
    align === 'center' ? 'mx-auto text-center items-center' : 'items-start text-left';

  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${alignClasses}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-emerald-900 uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-600" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">{description}</p>
      )}
    </div>
  );
};
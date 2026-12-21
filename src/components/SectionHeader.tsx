interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

/** Consistent heading block used across portfolio sections. */
export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-8 md:mb-10">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}

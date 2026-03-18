import type { ReactNode } from 'react';

type PageScaffoldProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export function PageScaffold({ eyebrow, title, description, children }: PageScaffoldProps) {
  return (
    <section>
      <p className="inline-flex rounded-full border border-ink/15 bg-ink px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white dark:border-slate-500/70 dark:bg-slate-700 dark:text-slate-100">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink">{title}</h2>
      <p className="mt-2 max-w-3xl text-sm text-ink/70 md:text-base">{description}</p>
      <div className="mt-6">{children}</div>
    </section>
  );
}

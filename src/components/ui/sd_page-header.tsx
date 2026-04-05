import type { ReactNode } from 'react';
import { sd_cn } from '@/lib/sd_cn';

type SdPageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
};

export function SdPageHeader({ eyebrow, title, description, actions, className }: SdPageHeaderProps) {
  return (
    <header className={sd_cn('sd_glass flex flex-col gap-4 rounded-[20px] px-4 py-4 md:flex-row md:items-end md:justify-between md:px-5', className)}>
      <div>
        {eyebrow ? (
          <div className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--sd-text-tertiary)]">{eyebrow}</div>
        ) : null}
        <h1 className="sd_heading mt-2 text-2xl font-semibold md:text-4xl">{title}</h1>
        {description ? <p className="mt-2 max-w-2xl text-sm text-[var(--sd-text-secondary)] md:text-[15px]">{description}</p> : null}
      </div>
      {actions ? <div className="flex items-center gap-3">{actions}</div> : null}
    </header>
  );
}

import type { HTMLAttributes } from 'react';
import { sd_cn } from '@/lib/sd_cn';

export function SdTable({ className, ...sd_props }: HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="relative w-full overflow-auto rounded-[20px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)]">
      <table className={sd_cn('w-full caption-bottom text-sm', className)} {...sd_props} />
    </div>
  );
}

export function SdTableHeader({ className, ...sd_props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={sd_cn('[&_tr]:border-b [&_tr]:border-[var(--sd-border-soft)]', className)} {...sd_props} />;
}

export function SdTableBody({ className, ...sd_props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={sd_cn('[&_tr:last-child]:border-0', className)} {...sd_props} />;
}

export function SdTableRow({ className, ...sd_props }: HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={sd_cn(
        'border-b border-[var(--sd-border-soft)] transition-colors hover:bg-[var(--sd-bg-hover)] data-[state=selected]:bg-[var(--sd-bg-active)]',
        className,
      )}
      {...sd_props}
    />
  );
}

export function SdTableHead({ className, ...sd_props }: HTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={sd_cn(
        'h-11 px-4 text-left text-xs font-semibold uppercase tracking-[0.14em] text-[var(--sd-text-tertiary)]',
        className,
      )}
      {...sd_props}
    />
  );
}

export function SdTableCell({ className, ...sd_props }: HTMLAttributes<HTMLTableCellElement>) {
  return <td className={sd_cn('p-4 align-middle text-[var(--sd-text-primary)]', className)} {...sd_props} />;
}

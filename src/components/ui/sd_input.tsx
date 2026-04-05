import type { InputHTMLAttributes } from 'react';
import { Search } from 'lucide-react';
import { sd_cn } from '@/lib/sd_cn';

type SdInputProps = InputHTMLAttributes<HTMLInputElement> & {
  sd_search?: boolean;
};

export function SdInput({ className, sd_search = false, ...sd_props }: SdInputProps) {
  return (
    <div className="relative">
      {sd_search ? (
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--sd-text-tertiary)]" />
      ) : null}
      <input
        className={sd_cn(
          'flex h-12 w-full rounded-[18px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)] px-4 text-sm text-[var(--sd-text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl outline-none transition-all placeholder:text-[var(--sd-text-tertiary)] focus-visible:border-[var(--sd-border-strong)] focus-visible:ring-2 focus-visible:ring-[var(--sd-ring)]',
          sd_search && 'pl-11',
          className,
        )}
        {...sd_props}
      />
    </div>
  );
}

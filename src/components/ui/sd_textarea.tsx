import type { TextareaHTMLAttributes } from 'react';
import { sd_cn } from '@/lib/sd_cn';

export function SdTextarea({ className, ...sd_props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={sd_cn(
        'flex min-h-28 w-full rounded-[20px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)] px-4 py-3 text-sm text-[var(--sd-text-primary)] backdrop-blur-xl outline-none transition-all placeholder:text-[var(--sd-text-tertiary)] focus-visible:border-[var(--sd-border-strong)] focus-visible:ring-2 focus-visible:ring-[var(--sd-ring)]',
        className,
      )}
      {...sd_props}
    />
  );
}

import type { LabelHTMLAttributes } from 'react';
import { sd_cn } from '@/lib/sd_cn';

export function SdFieldLabel({ className, ...sd_props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={sd_cn('mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-[var(--sd-text-tertiary)]', className)}
      {...sd_props}
    />
  );
}

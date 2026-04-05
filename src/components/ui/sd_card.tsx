import type { HTMLAttributes } from 'react';
import { sd_cn } from '@/lib/sd_cn';

export function SdCard({ className, ...sd_props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={sd_cn(
        'rounded-[20px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-surface)]/94 shadow-[var(--sd-shadow-card)] backdrop-blur-md',
        className,
      )}
      {...sd_props}
    />
  );
}

export function SdCardHeader({ className, ...sd_props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={sd_cn('flex flex-col gap-2 p-5', className)} {...sd_props} />;
}

export function SdCardTitle({ className, ...sd_props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={sd_cn('sd_heading text-lg font-medium text-[var(--sd-text-primary)]', className)}
      {...sd_props}
    />
  );
}

export function SdCardDescription({ className, ...sd_props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={sd_cn('text-sm text-[var(--sd-text-secondary)]', className)} {...sd_props} />;
}

export function SdCardContent({ className, ...sd_props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={sd_cn('px-5 pb-5', className)} {...sd_props} />;
}

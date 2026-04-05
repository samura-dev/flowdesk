import type { HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { sd_cn } from '@/lib/sd_cn';

const sd_badgeVariants = cva(
  'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.02em]',
  {
    variants: {
      variant: {
        neutral: 'border-[var(--sd-border-soft)] bg-[var(--sd-bg-muted)] text-[var(--sd-text-secondary)]',
        accent:
          'border-transparent bg-[color:rgba(42,168,149,0.16)] text-[var(--sd-accent-primary-strong)] dark:bg-[color:rgba(94,234,212,0.14)]',
        success: 'border-transparent bg-[color:rgba(5,150,105,0.12)] text-[var(--sd-success)] dark:bg-[color:rgba(52,211,153,0.14)]',
        warning: 'border-transparent bg-[color:rgba(217,119,6,0.12)] text-[var(--sd-warning)] dark:bg-[color:rgba(245,158,11,0.14)]',
        danger: 'border-transparent bg-[color:rgba(220,38,38,0.12)] text-[var(--sd-danger)] dark:bg-[color:rgba(248,113,113,0.14)]',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
);

type SdBadgeProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof sd_badgeVariants>;

export function SdBadge({ className, variant, ...sd_props }: SdBadgeProps) {
  return <div className={sd_cn(sd_badgeVariants({ variant }), className)} {...sd_props} />;
}

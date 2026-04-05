import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes } from 'react';
import { sd_cn } from '@/lib/sd_cn';

const sd_buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[14px] border text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'border-[color:rgba(42,168,149,0.28)] bg-[color:rgba(42,168,149,0.16)] text-[var(--sd-text-primary)] shadow-none hover:border-[color:rgba(42,168,149,0.4)] hover:bg-[color:rgba(42,168,149,0.24)] dark:border-transparent dark:bg-[var(--sd-accent-primary)] dark:text-[var(--sd-accent-foreground)] dark:hover:bg-[var(--sd-accent-primary-strong)]',
        secondary:
          'border-[var(--sd-border-soft)] bg-[var(--sd-bg-elevated)] text-[var(--sd-text-primary)] hover:border-[var(--sd-border-strong)] hover:bg-[var(--sd-bg-hover)]',
        ghost:
          'border-transparent bg-transparent text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-hover)] hover:text-[var(--sd-text-primary)]',
        glass:
          'border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)] text-[var(--sd-text-primary)] backdrop-blur-md hover:border-[var(--sd-border-strong)] hover:bg-[var(--sd-bg-hover)]',
        danger:
          'border-transparent bg-[var(--sd-danger)] text-white shadow-none hover:brightness-105',
      },
      size: {
        sm: 'h-9 px-3',
        md: 'h-10 px-4',
        lg: 'h-11 px-5',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'secondary',
      size: 'md',
    },
  },
);

type SdButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof sd_buttonVariants> & {
    asChild?: boolean;
  };

export function SdButton({
  className,
  variant,
  size,
  asChild = false,
  ...sd_props
}: SdButtonProps) {
  const SdComp = asChild ? Slot : 'button';

  return (
    <SdComp
      data-slot="button"
      className={sd_cn(sd_buttonVariants({ variant, size }), 'ring-[var(--sd-ring)]', className)}
      {...sd_props}
    />
  );
}

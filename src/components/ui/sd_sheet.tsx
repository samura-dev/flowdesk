import * as React from 'react';
import * as SdDialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { sd_cn } from '@/lib/sd_cn';

const sd_sheetVariants = cva(
  'fixed z-50 border border-[var(--sd-border-soft)] bg-[var(--sd-bg-elevated)] p-6 shadow-[var(--sd-shadow-popover)] backdrop-blur-xl transition-all',
  {
    variants: {
      side: {
        top: 'inset-x-3 top-3 rounded-[24px]',
        bottom: 'inset-x-3 bottom-3 rounded-[24px]',
        left: 'inset-y-3 left-3 h-[calc(100%-24px)] w-[min(92vw,420px)] rounded-[24px]',
        right: 'inset-y-3 right-3 h-[calc(100%-24px)] w-[min(92vw,420px)] rounded-[24px]',
      },
    },
    defaultVariants: {
      side: 'right',
    },
  },
);

export const SdSheet = SdDialogPrimitive.Root;
export const SdSheetTrigger = SdDialogPrimitive.Trigger;
export const SdSheetClose = SdDialogPrimitive.Close;
export const SdSheetPortal = SdDialogPrimitive.Portal;

export function SdSheetOverlay({
  className,
  ...sd_props
}: React.ComponentProps<typeof SdDialogPrimitive.Overlay>) {
  return (
    <SdDialogPrimitive.Overlay
      className={sd_cn('fixed inset-0 z-40 bg-[color:rgba(10,13,18,0.55)] backdrop-blur-sm', className)}
      {...sd_props}
    />
  );
}

type SdSheetContentProps = React.ComponentProps<typeof SdDialogPrimitive.Content> &
  VariantProps<typeof sd_sheetVariants>;

export function SdSheetContent({ side = 'right', className, children, ...sd_props }: SdSheetContentProps) {
  return (
    <SdSheetPortal>
      <SdSheetOverlay />
      <SdDialogPrimitive.Content className={sd_cn(sd_sheetVariants({ side }), className)} {...sd_props}>
        {children}
        <SdDialogPrimitive.Close className="absolute right-4 top-4 rounded-full p-1.5 text-[var(--sd-text-secondary)] transition-colors hover:bg-[var(--sd-bg-hover)] hover:text-[var(--sd-text-primary)]">
          <X className="h-4 w-4" />
          <span className="sr-only">Закрыть</span>
        </SdDialogPrimitive.Close>
      </SdDialogPrimitive.Content>
    </SdSheetPortal>
  );
}

export function SdSheetHeader({ className, ...sd_props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={sd_cn('mb-4 flex flex-col gap-2', className)} {...sd_props} />;
}

export function SdSheetTitle({
  className,
  ...sd_props
}: React.ComponentProps<typeof SdDialogPrimitive.Title>) {
  return (
    <SdDialogPrimitive.Title
      className={sd_cn('sd_heading text-2xl font-bold tracking-[-0.03em] text-[var(--sd-text-primary)]', className)}
      {...sd_props}
    />
  );
}

export function SdSheetDescription({
  className,
  ...sd_props
}: React.ComponentProps<typeof SdDialogPrimitive.Description>) {
  return (
    <SdDialogPrimitive.Description className={sd_cn('text-sm text-[var(--sd-text-secondary)]', className)} {...sd_props} />
  );
}

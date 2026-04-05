import * as React from 'react';
import * as SdDialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { sd_cn } from '@/lib/sd_cn';

export const SdDialog = SdDialogPrimitive.Root;
export const SdDialogTrigger = SdDialogPrimitive.Trigger;
export const SdDialogPortal = SdDialogPrimitive.Portal;
export const SdDialogClose = SdDialogPrimitive.Close;

export function SdDialogOverlay({
  className,
  ...sd_props
}: React.ComponentProps<typeof SdDialogPrimitive.Overlay>) {
  return (
    <SdDialogPrimitive.Overlay
      className={sd_cn(
        'fixed inset-0 z-50 bg-[color:rgba(10,13,18,0.55)] backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out',
        className,
      )}
      {...sd_props}
    />
  );
}

export function SdDialogContent({
  className,
  children,
  ...sd_props
}: React.ComponentProps<typeof SdDialogPrimitive.Content>) {
  return (
    <SdDialogPortal>
      <SdDialogOverlay />
      <SdDialogPrimitive.Content
        className={sd_cn(
          'fixed left-1/2 top-1/2 z-50 grid w-[min(94vw,920px)] max-h-[90vh] overflow-x-hidden overflow-y-auto -translate-x-1/2 -translate-y-1/2 gap-4 rounded-[24px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-elevated)] p-6 shadow-[var(--sd-shadow-popover)] backdrop-blur-xl',
          className,
        )}
        {...sd_props}
      >
        {children}
        <SdDialogPrimitive.Close className="absolute right-4 top-4 rounded-full p-1.5 text-[var(--sd-text-secondary)] transition-colors hover:bg-[var(--sd-bg-hover)] hover:text-[var(--sd-text-primary)]">
          <X className="h-4 w-4" />
          <span className="sr-only">Закрыть</span>
        </SdDialogPrimitive.Close>
      </SdDialogPrimitive.Content>
    </SdDialogPortal>
  );
}

export function SdDialogHeader({ className, ...sd_props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={sd_cn('flex flex-col gap-2', className)} {...sd_props} />;
}

export function SdDialogFooter({ className, ...sd_props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={sd_cn('flex justify-end gap-3', className)} {...sd_props} />;
}

export function SdDialogTitle({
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

export function SdDialogDescription({
  className,
  ...sd_props
}: React.ComponentProps<typeof SdDialogPrimitive.Description>) {
  return (
    <SdDialogPrimitive.Description
      className={sd_cn('text-sm leading-6 text-[var(--sd-text-secondary)]', className)}
      {...sd_props}
    />
  );
}

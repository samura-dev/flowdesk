import * as React from 'react';
import * as SdDropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { Check, ChevronRight } from 'lucide-react';
import { sd_cn } from '@/lib/sd_cn';

export const SdDropdownMenu = SdDropdownMenuPrimitive.Root;
export const SdDropdownMenuTrigger = SdDropdownMenuPrimitive.Trigger;
export const SdDropdownMenuGroup = SdDropdownMenuPrimitive.Group;
export const SdDropdownMenuPortal = SdDropdownMenuPrimitive.Portal;
export const SdDropdownMenuSub = SdDropdownMenuPrimitive.Sub;
export const SdDropdownMenuRadioGroup = SdDropdownMenuPrimitive.RadioGroup;

export function SdDropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...sd_props
}: React.ComponentProps<typeof SdDropdownMenuPrimitive.SubTrigger> & { inset?: boolean }) {
  return (
    <SdDropdownMenuPrimitive.SubTrigger
      className={sd_cn(
        'flex cursor-default select-none items-center rounded-[12px] px-3 py-2 text-sm outline-none transition-colors focus:bg-[var(--sd-bg-hover)] data-[state=open]:bg-[var(--sd-bg-hover)]',
        inset && 'pl-8',
        className,
      )}
      {...sd_props}
    >
      {children}
      <ChevronRight className="ml-auto h-4 w-4" />
    </SdDropdownMenuPrimitive.SubTrigger>
  );
}

export function SdDropdownMenuSubContent({
  className,
  ...sd_props
}: React.ComponentProps<typeof SdDropdownMenuPrimitive.SubContent>) {
  return (
    <SdDropdownMenuPrimitive.SubContent
      className={sd_cn(
        'z-50 min-w-40 rounded-[18px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-elevated)] p-1 text-[var(--sd-text-primary)] shadow-[var(--sd-shadow-popover)] backdrop-blur-xl',
        className,
      )}
      {...sd_props}
    />
  );
}

export function SdDropdownMenuContent({
  className,
  sideOffset = 8,
  ...sd_props
}: React.ComponentProps<typeof SdDropdownMenuPrimitive.Content>) {
  return (
    <SdDropdownMenuPrimitive.Portal>
      <SdDropdownMenuPrimitive.Content
        sideOffset={sideOffset}
        className={sd_cn(
          'z-50 min-w-48 rounded-[18px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-elevated)] p-1 text-[var(--sd-text-primary)] shadow-[var(--sd-shadow-popover)] backdrop-blur-xl',
          className,
        )}
        {...sd_props}
      />
    </SdDropdownMenuPrimitive.Portal>
  );
}

export function SdDropdownMenuItem({
  className,
  inset,
  ...sd_props
}: React.ComponentProps<typeof SdDropdownMenuPrimitive.Item> & {
  inset?: boolean;
}) {
  return (
    <SdDropdownMenuPrimitive.Item
      className={sd_cn(
        'relative flex cursor-default select-none items-center gap-2 rounded-[12px] px-3 py-2 text-sm outline-none transition-colors focus:bg-[var(--sd-bg-hover)]',
        inset && 'pl-8',
        className,
      )}
      {...sd_props}
    />
  );
}

export function SdDropdownMenuCheckboxItem({
  className,
  children,
  checked,
  ...sd_props
}: React.ComponentProps<typeof SdDropdownMenuPrimitive.CheckboxItem>) {
  return (
    <SdDropdownMenuPrimitive.CheckboxItem
      checked={checked}
      className={sd_cn(
        'relative flex cursor-default select-none items-center rounded-[12px] py-2 pl-8 pr-3 text-sm outline-none transition-colors focus:bg-[var(--sd-bg-hover)]',
        className,
      )}
      {...sd_props}
    >
      <span className="absolute left-2.5 flex h-4 w-4 items-center justify-center">
        <SdDropdownMenuPrimitive.ItemIndicator>
          <Check className="h-3.5 w-3.5" />
        </SdDropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </SdDropdownMenuPrimitive.CheckboxItem>
  );
}

export function SdDropdownMenuSeparator({
  className,
  ...sd_props
}: React.ComponentProps<typeof SdDropdownMenuPrimitive.Separator>) {
  return <SdDropdownMenuPrimitive.Separator className={sd_cn('my-1 h-px bg-[var(--sd-border-soft)]', className)} {...sd_props} />;
}

export function SdDropdownMenuLabel({
  className,
  inset,
  ...sd_props
}: React.ComponentProps<typeof SdDropdownMenuPrimitive.Label> & {
  inset?: boolean;
}) {
  return (
    <SdDropdownMenuPrimitive.Label
      className={sd_cn('px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sd-text-tertiary)]', inset && 'pl-8', className)}
      {...sd_props}
    />
  );
}

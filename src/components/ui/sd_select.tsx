import * as SdSelectPrimitive from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';
import { sd_cn } from '@/lib/sd_cn';

export const SdSelect = SdSelectPrimitive.Root;
export const SdSelectValue = SdSelectPrimitive.Value;

export function SdSelectTrigger({
  className,
  children,
  ...sd_props
}: React.ComponentProps<typeof SdSelectPrimitive.Trigger>) {
  return (
    <SdSelectPrimitive.Trigger
      className={sd_cn(
        'flex h-11 w-full items-center justify-between rounded-[16px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)] px-4 text-sm text-[var(--sd-text-primary)] backdrop-blur-xl outline-none transition-all focus:ring-2 focus:ring-[var(--sd-ring)]',
        className,
      )}
      {...sd_props}
    >
      {children}
      <SdSelectPrimitive.Icon asChild>
        <ChevronDown className="h-4 w-4 text-[var(--sd-text-tertiary)]" />
      </SdSelectPrimitive.Icon>
    </SdSelectPrimitive.Trigger>
  );
}

export function SdSelectContent({
  className,
  children,
  position = 'popper',
  ...sd_props
}: React.ComponentProps<typeof SdSelectPrimitive.Content>) {
  return (
    <SdSelectPrimitive.Portal>
      <SdSelectPrimitive.Content
        position={position}
        className={sd_cn(
          'z-50 min-w-[8rem] overflow-hidden rounded-[20px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-elevated)] p-1 text-[var(--sd-text-primary)] shadow-[var(--sd-shadow-popover)] backdrop-blur-2xl',
          className,
        )}
        {...sd_props}
      >
        <SdSelectPrimitive.Viewport>{children}</SdSelectPrimitive.Viewport>
      </SdSelectPrimitive.Content>
    </SdSelectPrimitive.Portal>
  );
}

export function SdSelectItem({
  className,
  children,
  ...sd_props
}: React.ComponentProps<typeof SdSelectPrimitive.Item>) {
  return (
    <SdSelectPrimitive.Item
      className={sd_cn(
        'relative flex w-full cursor-default select-none items-center rounded-[14px] py-2 pl-9 pr-3 text-sm outline-none transition-colors focus:bg-[var(--sd-bg-hover)]',
        className,
      )}
      {...sd_props}
    >
      <span className="absolute left-3 flex h-3.5 w-3.5 items-center justify-center">
        <SdSelectPrimitive.ItemIndicator>
          <Check className="h-3.5 w-3.5" />
        </SdSelectPrimitive.ItemIndicator>
      </span>
      <SdSelectPrimitive.ItemText>{children}</SdSelectPrimitive.ItemText>
    </SdSelectPrimitive.Item>
  );
}

import * as SdTabsPrimitive from '@radix-ui/react-tabs';
import { sd_cn } from '@/lib/sd_cn';

export const SdTabs = SdTabsPrimitive.Root;

export function SdTabsList({
  className,
  ...sd_props
}: React.ComponentProps<typeof SdTabsPrimitive.List>) {
  return (
    <SdTabsPrimitive.List
      className={sd_cn(
        'inline-flex h-12 items-center rounded-[18px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)] p-1 text-[var(--sd-text-secondary)] backdrop-blur-xl',
        className,
      )}
      {...sd_props}
    />
  );
}

export function SdTabsTrigger({
  className,
  ...sd_props
}: React.ComponentProps<typeof SdTabsPrimitive.Trigger>) {
  return (
    <SdTabsPrimitive.Trigger
      className={sd_cn(
        'inline-flex min-w-24 items-center justify-center rounded-[14px] border border-transparent px-4 py-2 text-sm font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--sd-ring)] data-[state=active]:bg-[color:rgba(42,168,149,0.14)] data-[state=active]:border-[color:rgba(42,168,149,0.3)] data-[state=active]:text-[var(--sd-text-primary)] data-[state=active]:shadow-none dark:data-[state=active]:bg-[var(--sd-bg-elevated)] dark:data-[state=active]:border-[var(--sd-border-soft)]',
        className,
      )}
      {...sd_props}
    />
  );
}

export const SdTabsContent = SdTabsPrimitive.Content;

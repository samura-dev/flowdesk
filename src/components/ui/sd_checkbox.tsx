import * as SdCheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check } from 'lucide-react';
import { sd_cn } from '@/lib/sd_cn';

type SdCheckboxProps = React.ComponentProps<typeof SdCheckboxPrimitive.Root>;

export function SdCheckbox({ className, ...sd_props }: SdCheckboxProps) {
  return (
    <SdCheckboxPrimitive.Root
      className={sd_cn(
        'peer h-5 w-5 shrink-0 rounded-md border border-[var(--sd-border-strong)] bg-[var(--sd-bg-glass)] shadow-sm outline-none transition-all focus-visible:ring-2 focus-visible:ring-[var(--sd-ring)] data-[state=checked]:border-transparent data-[state=checked]:bg-[var(--sd-accent-primary)] data-[state=checked]:text-white data-[state=unchecked]:hover:border-[color:rgba(42,168,149,0.35)] data-[state=unchecked]:hover:bg-[color:rgba(42,168,149,0.06)] dark:data-[state=unchecked]:hover:border-[color:rgba(94,234,212,0.28)] dark:data-[state=unchecked]:hover:bg-[color:rgba(94,234,212,0.06)]',
        className,
      )}
      {...sd_props}
    >
      <SdCheckboxPrimitive.Indicator className="flex items-center justify-center text-current">
        <Check className="h-3.5 w-3.5" />
      </SdCheckboxPrimitive.Indicator>
    </SdCheckboxPrimitive.Root>
  );
}

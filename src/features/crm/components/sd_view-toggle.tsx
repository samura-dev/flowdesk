import { LayoutGrid, Menu } from 'lucide-react';
import { SdButton } from '@/components/ui/sd_button';
import type { sd_ViewMode } from '@/features/crm/sd_types';

type sd_ViewToggleProps = {
  sd_mode: sd_ViewMode;
  sd_setMode: (sd_mode: sd_ViewMode) => void;
};

export function SdViewToggle({ sd_mode, sd_setMode }: sd_ViewToggleProps) {
  return (
    <div className="inline-flex items-center rounded-[12px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)] p-1">
      <SdButton
        size="icon"
        variant={sd_mode === 'cards' ? 'primary' : 'ghost'}
        className="h-8 w-8 rounded-[10px]"
        onClick={() => sd_setMode('cards')}
      >
        <LayoutGrid className="h-4 w-4" />
      </SdButton>
      <SdButton
        size="icon"
        variant={sd_mode === 'table' ? 'primary' : 'ghost'}
        className="h-8 w-8 rounded-[10px]"
        onClick={() => sd_setMode('table')}
      >
        <Menu className="h-4 w-4" />
      </SdButton>
    </div>
  );
}


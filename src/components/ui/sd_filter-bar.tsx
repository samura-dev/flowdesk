import { X } from 'lucide-react';
import { SdButton } from '@/components/ui/sd_button';
import { SdInput } from '@/components/ui/sd_input';
import { SdSelect, SdSelectContent, SdSelectItem, SdSelectTrigger, SdSelectValue } from '@/components/ui/sd_select';

type SdFilterBarProps = {
  onReset?: () => void;
};

export function SdFilterBar({ onReset }: SdFilterBarProps) {
  return (
    <div className="sd_glass flex flex-col gap-3 rounded-[24px] p-3 md:flex-row md:items-center">
      <SdInput sd_search placeholder="Поиск по проектам и клиентам" className="md:flex-1" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:w-[520px]">
        <SdSelect defaultValue="all">
          <SdSelectTrigger>
            <SdSelectValue placeholder="Статус" />
          </SdSelectTrigger>
          <SdSelectContent>
            <SdSelectItem value="all">Все статусы</SdSelectItem>
            <SdSelectItem value="new">Новый</SdSelectItem>
            <SdSelectItem value="in_progress">В работе</SdSelectItem>
            <SdSelectItem value="paused">Пауза</SdSelectItem>
            <SdSelectItem value="done">Готово</SdSelectItem>
          </SdSelectContent>
        </SdSelect>

        <SdSelect defaultValue="deadline">
          <SdSelectTrigger>
            <SdSelectValue placeholder="Сортировка" />
          </SdSelectTrigger>
          <SdSelectContent>
            <SdSelectItem value="deadline">По дедлайну</SdSelectItem>
            <SdSelectItem value="updated">По обновлению</SdSelectItem>
            <SdSelectItem value="priority">По приоритету</SdSelectItem>
          </SdSelectContent>
        </SdSelect>

        <SdButton variant="ghost" className="justify-center" onClick={onReset}>
          <X className="h-4 w-4" />
          Сброс
        </SdButton>
      </div>
    </div>
  );
}

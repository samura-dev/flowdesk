import { ChevronRight, Plus } from 'lucide-react';
import { SdButton } from '@/components/ui/sd_button';
import { SdCard, SdCardContent, SdCardDescription, SdCardHeader, SdCardTitle } from '@/components/ui/sd_card';
import type { sd_NavItem, sd_Page } from '@/features/crm/sd_types';

type sd_SidebarProps = {
  sd_items: sd_NavItem[];
  sd_isOpen: boolean;
  sd_activePage: sd_Page;
  sd_setOpen: (sd_open: boolean) => void;
  sd_setPage: (sd_page: sd_Page) => void;
  sd_onCreateProject: () => void;
  sd_onCreateTask: () => void;
};

export function SdSidebar({
  sd_items,
  sd_isOpen,
  sd_activePage,
  sd_setOpen,
  sd_setPage,
  sd_onCreateProject,
  sd_onCreateTask,
}: sd_SidebarProps) {
  return (
    <aside
      className={`sticky top-5 hidden h-[calc(100vh-40px)] shrink-0 self-start transition-[width] duration-300 lg:block ${
        sd_isOpen ? 'w-[260px]' : 'w-[74px]'
      }`}
    >
      <div
        className={`sd_glass flex h-full w-full flex-col rounded-[24px] transition-[padding] duration-300 ${
          sd_isOpen ? 'p-3' : 'p-2'
        }`}
        onMouseEnter={() => sd_setOpen(true)}
        onMouseLeave={() => sd_setOpen(false)}
      >
        <div className={`mb-7 flex items-center ${sd_isOpen ? 'gap-3 px-2 pt-2' : 'justify-center pt-2'}`}>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[var(--sd-accent-primary)] text-sm font-semibold text-[var(--sd-accent-foreground)]">
            FD
          </div>
          <div className={`min-w-0 transition-all duration-300 ${sd_isOpen ? 'translate-x-0 opacity-100' : 'pointer-events-none w-0 -translate-x-2 opacity-0'}`}>
            <div className="sd_heading text-lg font-semibold">FlowDesk</div>
            <div className="text-sm text-[var(--sd-text-secondary)]">Личная CRM</div>
          </div>
        </div>

        <nav className="flex flex-col gap-2">
          {sd_items.map(({ label: sd_label, icon: SdIcon }) => (
            <button
              key={sd_label}
              className={`group flex items-center rounded-[14px] py-2.5 text-left text-sm transition-colors ${
                sd_isOpen ? 'gap-3 px-3' : 'justify-center px-0'
              } ${
                sd_activePage === sd_label
                  ? 'bg-[var(--sd-bg-active)] text-[var(--sd-text-primary)] shadow-[var(--sd-shadow-card)]'
                  : 'text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-hover)] hover:text-[var(--sd-text-primary)]'
              }`}
              onClick={() => sd_setPage(sd_label)}
            >
              <SdIcon className="h-4 w-4 shrink-0" />
              <span
                className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${
                  sd_isOpen ? 'max-w-40 translate-x-0 opacity-100' : 'max-w-0 -translate-x-2 opacity-0'
                }`}
              >
                {sd_label}
              </span>
            </button>
          ))}
        </nav>

        <div className="mt-auto pb-2">
          <SdCard className={`bg-transparent transition-all duration-300 ${sd_isOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none h-0 translate-y-2 overflow-hidden opacity-0'}`}>
            <SdCardHeader className="pb-3">
              <SdCardTitle className="text-base">Быстрое действие</SdCardTitle>
              <SdCardDescription>Создай запись из любой страницы</SdCardDescription>
            </SdCardHeader>
            <SdCardContent className="flex flex-col gap-3">
              <SdButton variant="primary" className="w-full justify-between" onClick={sd_onCreateProject}>
                Новый проект
                <Plus className="h-4 w-4" />
              </SdButton>
              <SdButton variant="secondary" className="w-full justify-between" onClick={sd_onCreateTask}>
                Новая задача
                <ChevronRight className="h-4 w-4" />
              </SdButton>
            </SdCardContent>
          </SdCard>
        </div>
      </div>
    </aside>
  );
}

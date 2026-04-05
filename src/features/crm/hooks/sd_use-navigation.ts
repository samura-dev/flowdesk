import { useState, useEffect } from 'react';
import type { sd_Page, sd_ViewMode } from '@/features/crm/sd_types';

export function useSdNavigation() {
  const [sd_isSidebarOpen, setSdIsSidebarOpen] = useState(false);
  const [sd_isMobileMenuOpen, setSdIsMobileMenuOpen] = useState(false);
  const [sd_isSearchOpen, setSdIsSearchOpen] = useState(false);
  const [sd_activePage, setSdActivePage] = useState<sd_Page>('Дашборд');
  const [sd_openProjectId, setSdOpenProjectId] = useState<string | null>(null);
  const [sd_openClientId, setSdOpenClientId] = useState<string | null>(null);
  const [sd_sortEnabled, setSdSortEnabled] = useState(false);
  const [sd_viewModes, setSdViewModes] = useState<Record<'Проекты' | 'Клиенты' | 'Задачи' | 'Напоминания', sd_ViewMode>>({
    Проекты: 'cards',
    Клиенты: 'cards',
    Задачи: 'cards',
    Напоминания: 'cards',
  });

  const sd_setViewMode = (sd_page: 'Проекты' | 'Клиенты' | 'Задачи' | 'Напоминания', sd_mode: sd_ViewMode) => {
    setSdViewModes((sd_prev) => ({ ...sd_prev, [sd_page]: sd_mode }));
  };

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSdIsSearchOpen((open) => !open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  return {
    sd_isSidebarOpen, setSdIsSidebarOpen,
    sd_isMobileMenuOpen, setSdIsMobileMenuOpen,
    sd_isSearchOpen, setSdIsSearchOpen,
    sd_activePage, setSdActivePage,
    sd_openProjectId, setSdOpenProjectId,
    sd_openClientId, setSdOpenClientId,
    sd_sortEnabled, setSdSortEnabled,
    sd_viewModes, sd_setViewMode
  };
}

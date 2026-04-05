const fs = require('fs');

let appContent = fs.readFileSync('src/App.tsx', 'utf8');

const imports = `import { useState } from 'react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { Hand, Menu, Plus, ChevronRight } from 'lucide-react';
import { SdButton } from '@/components/ui/sd_button';
import { SdCard, SdCardHeader, SdCardTitle, SdCardDescription, SdCardContent } from '@/components/ui/sd_card';
import { SdPageHeader } from '@/components/ui/sd_page-header';
import { SdSheet, SdSheetContent, SdSheetTrigger } from '@/components/ui/sd_sheet';
import { SdDashboardPage } from '@/features/crm/components/sd_dashboard-page';
import { SdBudgetPage } from '@/features/crm/components/sd_budget-page';
import { SdClientDetailsPage } from '@/features/crm/components/sd_client-details-page';
import { SdClientsPage } from '@/features/crm/components/sd_clients-page';
import { SdProjectDetailsPage } from '@/features/crm/components/sd_project-details-page';
import { SdProjectsPage } from '@/features/crm/components/sd_projects-page';
import { SdRemindersPage } from '@/features/crm/components/sd_reminders-page';
import { SdTasksPage } from '@/features/crm/components/sd_tasks-page';
import { SdEntityModal } from '@/features/crm/components/sd_entity-modal';
import { SdSidebar } from '@/features/crm/components/sd_sidebar';
import { SdThemeToggle } from '@/features/crm/components/sd_theme-toggle';
import { useSdCrmData } from '@/features/crm/model/sd_use-crm';
import { sd_navigation } from '@/features/crm/sd_mock-data';
import { useSdNavigation } from '@/features/crm/hooks/sd_use-navigation';
import { useSdAppDerivations } from '@/features/crm/hooks/sd_use-app-derivations';
import { useSdModals } from '@/features/crm/hooks/sd_use-modals';
import type { sd_Page } from '@/features/crm/sd_types';
`;

const newBody = `
function App() {
  const {
    sd_isSidebarOpen, setSdIsSidebarOpen,
    sd_isMobileMenuOpen, setSdIsMobileMenuOpen,
    sd_activePage, setSdActivePage,
    sd_openProjectId, setSdOpenProjectId,
    sd_openClientId, setSdOpenClientId,
    sd_sortEnabled, setSdSortEnabled,
    sd_viewModes, sd_setViewMode
  } = useSdNavigation();

  const crmApi = useSdCrmData();
  const { sd_clients, sd_projects, sd_tasks, sd_reminders, sd_isLoading, setSdProjects, setSdClients, setSdTasks, setSdReminders } = crmApi;

  const {
    sd_modal,
    sd_projectDraft, setSdProjectDraft,
    sd_clientDraft, setSdClientDraft,
    sd_taskDraft, setSdTaskDraft,
    sd_reminderDraft, setSdReminderDraft,
    sd_openCreate,
    sd_openEdit,
    sd_openDelete,
    sd_closeModal,
    sd_saveModal,
    sd_deleteModal
  } = useSdModals(crmApi);

  const {
    sd_clientMap,
    sd_projectMap,
    sd_activeProjects,
    sd_openProject,
    sd_openClient,
    sd_openClientProjects,
    sd_openProjectTasks,
    sd_openProjectReminders,
    sd_stats,
  } = useSdAppDerivations({ sd_clients, sd_projects, sd_tasks, sd_reminders, sd_openProjectId, sd_openClientId });

  const sd_toggleTaskDone = (sd_id: string, sd_done: boolean) => {
    const sd_task = sd_tasks.find((t) => t.id === sd_id);
    if (!sd_task) return;
    setSdTasks((sd_prev) =>
      sd_prev.map((t) => (t.id === sd_id ? { ...t, status: sd_done ? 'Готово' : 'К выполнению' } : t)),
    );
    crmApi.sd_updateTask(sd_id, { ...sd_task, status: sd_done ? 'Готово' : 'К выполнению' }).catch((error) => {
      console.error('Failed to toggle task status:', error);
      setSdTasks((sd_prev) =>
        sd_prev.map((t) => (t.id === sd_id ? { ...t, status: sd_task.status } : t)),
      );
      toast.error('Ошибка при сохранении статуса задачи. Попробуйте еще раз.');
    });
  };

  const sd_moveEntity = <T extends { id: string }>(sd_list: T[], sd_fromId: string, sd_toId: string) => {
    const sd_fromIndex = sd_list.findIndex((sd_item) => sd_item.id === sd_fromId);
    const sd_toIndex = sd_list.findIndex((sd_item) => sd_item.id === sd_toId);
    if (sd_fromIndex === -1 || sd_toIndex === -1 || sd_fromIndex === sd_toIndex) return sd_list;
    const sd_next = [...sd_list];
    const [sd_moved] = sd_next.splice(sd_fromIndex, 1);
    sd_next.splice(sd_toIndex, 0, sd_moved);
    return sd_next;
  };

  const sd_pageDescription: Record<sd_Page, string> = {
    Дашборд: 'Главный экран с активными проектами, задачами на сегодня и ключевыми показателями.',
    Проекты: 'Все клиентские проекты в одном месте: карточки, таблица и быстрые действия.',
    Клиенты: 'Карточки клиентов с контактами, заметками и связкой с проектами.',
    Задачи: 'Список задач по проектам с приоритетами и сроками.',
    Напоминания: 'Напоминания по проектам и задачам с быстрым редактированием.',
    Бюджет: 'Финансы по проектам: заработано, в работе, ожидается и риск по этапам.',
  };

  const sd_canSortOnPage = sd_activePage === 'Проекты' || sd_activePage === 'Клиенты' || sd_activePage === 'Задачи' || sd_activePage === 'Напоминания';
`;

const renderMatch = appContent.match(/return \(\s*<div className=\"relative(.*)/s);
if(renderMatch) {
  const finalFile = imports + '\n' + newBody + '\n  return (\n    <div className=\"relative' + renderMatch[1];
  fs.writeFileSync('src/App.tsx', finalFile);
  console.log('Success');
} else {
  console.log('Failed to match render');
}

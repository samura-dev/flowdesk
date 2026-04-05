import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { Hand, Menu, Plus, ChevronRight, Search } from 'lucide-react';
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
import { SdGlobalSearch } from '@/features/crm/components/sd_global-search';
import { useSdCrmData } from '@/features/crm/model/sd_use-crm';
import { sd_navigation } from '@/features/crm/sd_mock-data';
import { useSdNavigation } from '@/features/crm/hooks/sd_use-navigation';
import { useSdAppDerivations } from '@/features/crm/hooks/sd_use-app-derivations';
import { useSdModals } from '@/features/crm/hooks/sd_use-modals';
import type { sd_Page } from '@/features/crm/sd_types';

function App() {
  const {
    sd_isSidebarOpen, setSdIsSidebarOpen,
    sd_isMobileMenuOpen, setSdIsMobileMenuOpen,
    sd_isSearchOpen, setSdIsSearchOpen,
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

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="flex min-h-[calc(100vh-20px)] w-full gap-5 px-[20px] pt-[20px] pb-[20px]">
        <SdSidebar
          sd_items={sd_navigation}
          sd_isOpen={sd_isSidebarOpen}
          sd_activePage={sd_activePage}
          sd_setOpen={setSdIsSidebarOpen}
          sd_setPage={(sd_page) => {
            setSdActivePage(sd_page);
            setSdSortEnabled(false);
            setSdOpenProjectId(null);
            setSdOpenClientId(null);
          }}
          sd_onCreateProject={() => sd_openCreate('project')}
          sd_onCreateTask={() => sd_openCreate('task')}
        />

        <motion.main layout initial={false} animate={{ opacity: 1, x: sd_isSidebarOpen ? 0 : -2 }} transition={{ duration: 0.24, ease: 'easeOut' }} className="flex min-h-[calc(100vh-40px)] min-w-0 flex-1 flex-col gap-5">
          <SdPageHeader
            eyebrow={sd_activePage}
            title={
              sd_openProject
                ? sd_openProject.title
                : sd_openClient
                  ? sd_openClient.name
                : sd_activePage === 'Дашборд'
                  ? 'FlowDesk Дашборд'
                  : sd_activePage
            }
            description={
              sd_openProject
                ? `${sd_clientMap.get(sd_openProject.clientId)?.name ?? 'Клиент не выбран'} • ${sd_openProject.status} • ${
                    sd_openProject.deadline || 'Без срока'
                  } • ${sd_openProject.budget}`
                : sd_openClient
                  ? `${sd_openClient.contact} • ${sd_openClient.notes || 'Без заметок'}`
                : sd_pageDescription[sd_activePage]
            }
            actions={
              <>
                <SdSheet open={sd_isMobileMenuOpen} onOpenChange={setSdIsMobileMenuOpen}>
                  <SdSheetTrigger asChild>
                    <SdButton size="icon" variant="glass" className="lg:hidden shrink-0">
                      <Menu className="h-4 w-4" />
                    </SdButton>
                  </SdSheetTrigger>
                  <SdSheetContent side="left" className="flex w-[280px] flex-col gap-6 p-4">
                    <div className="flex items-center gap-3 px-2 pt-2">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[var(--sd-accent-primary)] text-sm font-semibold text-[var(--sd-accent-foreground)]">
                        FD
                      </div>
                      <div>
                        <div className="sd_heading text-lg font-semibold">FlowDesk</div>
                        <div className="text-sm text-[var(--sd-text-secondary)]">Личная CRM</div>
                      </div>
                    </div>
                    <nav className="flex flex-col gap-2">
                      {sd_navigation.map(({ label: sd_label, icon: SdIcon }) => (
                        <button
                          key={sd_label}
                          onClick={() => {
                            setSdActivePage(sd_label);
                            setSdSortEnabled(false);
                            setSdOpenProjectId(null);
                            setSdOpenClientId(null);
                            setSdIsMobileMenuOpen(false);
                          }}
                          className={`group flex items-center gap-3 rounded-[14px] px-3 py-2.5 text-left text-sm transition-colors ${
                            sd_activePage === sd_label
                              ? 'bg-[var(--sd-bg-active)] text-[var(--sd-text-primary)] shadow-[var(--sd-shadow-card)]'
                              : 'text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-hover)] hover:text-[var(--sd-text-primary)]'
                          }`}
                        >
                          <SdIcon className="h-4 w-4 shrink-0" />
                          {sd_label}
                        </button>
                      ))}
                    </nav>
                    <div className="mt-auto pb-2">
                      <SdCard className="border-[var(--sd-border-soft)] bg-transparent">
                        <SdCardHeader className="pb-3">
                          <SdCardTitle className="text-base">Быстрое действие</SdCardTitle>
                          <SdCardDescription className="text-xs">Создай запись из любой страницы</SdCardDescription>
                        </SdCardHeader>
                        <SdCardContent className="flex flex-col gap-3">
                          <SdButton variant="primary" className="w-full justify-between" onClick={() => { sd_openCreate('project'); setSdIsMobileMenuOpen(false); }}>
                            Новый проект
                            <Plus className="h-4 w-4" />
                          </SdButton>
                          <SdButton variant="secondary" className="w-full justify-between" onClick={() => { sd_openCreate('task'); setSdIsMobileMenuOpen(false); }}>
                            Новая задача
                            <ChevronRight className="h-4 w-4" />
                          </SdButton>
                        </SdCardContent>
                      </SdCard>
                    </div>
                  </SdSheetContent>
                </SdSheet>
                {sd_canSortOnPage && !sd_openProject && !sd_openClient ? (
                  <SdButton
                    size="icon"
                    variant={sd_sortEnabled ? 'primary' : 'glass'}
                    onClick={() => setSdSortEnabled((sd_prev) => !sd_prev)}
                    aria-label={sd_sortEnabled ? 'Выключить режим перемещения' : 'Включить режим перемещения'}
                    title={sd_sortEnabled ? 'Режим перемещения включен' : 'Режим перемещения выключен'}
                  >
                    <Hand className="h-4 w-4" />
                  </SdButton>
                ) : null}
                <SdButton 
                  size="icon" 
                  variant="glass" 
                  onClick={() => setSdIsSearchOpen(true)}
                  aria-label="Поиск (Cmd+K)"
                  title="Поиск (Cmd+K)"
                >
                  <Search className="h-4 w-4" />
                </SdButton>
                <SdThemeToggle />
              </>
            }
          />

          {sd_activePage === 'Дашборд' ? (
            <SdDashboardPage
              sd_stats={sd_stats}
              sd_activeProjects={sd_activeProjects}
              sd_tasks={sd_tasks}
              sd_clientNameById={(sd_id) => sd_clientMap.get(sd_id)?.name ?? 'Клиент'}
              sd_projectNameById={(sd_id) => sd_projectMap.get(sd_id)?.title ?? 'Проект'}
              sd_onToggleTaskStatus={sd_toggleTaskDone}
              sd_onDoneProject={(sd_id) => {
                const sd_project = sd_projects.find((sd_item) => sd_item.id === sd_id);
                if (!sd_project) return;
                void crmApi.sd_updateProject(sd_id, { ...sd_project, done: true, status: 'Готово' });
              }}
              sd_onEditProject={(sd_id) => sd_openEdit('project', sd_id)}
              sd_onDeleteProject={(sd_id) => sd_openDelete('project', sd_id)}
              sd_onRestoreProjects={() => sd_openCreate('project')}
            />
          ) : null}

          {sd_activePage === 'Проекты' && sd_openProject ? (
            <SdProjectDetailsPage
              sd_project={sd_openProject}
              sd_clientName={sd_clientMap.get(sd_openProject.clientId)?.name ?? 'Клиент не выбран'}
              sd_tasks={sd_openProjectTasks}
              sd_reminders={sd_openProjectReminders}
              sd_onBack={() => setSdOpenProjectId(null)}
              sd_onEditProject={(sd_id) => sd_openEdit('project', sd_id)}
              sd_onEditTask={(sd_id) => sd_openEdit('task', sd_id)}
              sd_onEditReminder={(sd_id) => sd_openEdit('reminder', sd_id)}
            />
          ) : null}

          {sd_activePage === 'Проекты' && !sd_openProject ? (
            <SdProjectsPage
              sd_mode={sd_viewModes.Проекты}
              sd_setMode={(sd_mode) => sd_setViewMode('Проекты', sd_mode)}
              sd_projects={sd_projects}
              sd_clientNameById={(sd_id) => sd_clientMap.get(sd_id)?.name ?? 'Не задан'}
              sd_sortEnabled={sd_sortEnabled}
              sd_onCreate={() => sd_openCreate('project')}
              sd_onOpen={(sd_id) => {
                setSdOpenProjectId(sd_id);
                setSdOpenClientId(null);
                setSdSortEnabled(false);
              }}
              sd_onEdit={(sd_id) => sd_openEdit('project', sd_id)}
              sd_onDelete={(sd_id) => sd_openDelete('project', sd_id)}
              sd_onReorder={(sd_fromId, sd_toId) => setSdProjects((sd_prev) => sd_moveEntity(sd_prev, sd_fromId, sd_toId))}
            />
          ) : null}

          {sd_activePage === 'Клиенты' && sd_openClient ? (
            <SdClientDetailsPage
              sd_client={sd_openClient}
              sd_projects={sd_openClientProjects}
              sd_tasks={sd_tasks}
              sd_reminders={sd_reminders}
              sd_onBack={() => setSdOpenClientId(null)}
              sd_onOpenProject={(sd_id) => {
                setSdActivePage('Проекты');
                setSdOpenProjectId(sd_id);
                setSdOpenClientId(null);
                setSdSortEnabled(false);
              }}
              sd_onEditClient={(sd_id) => sd_openEdit('client', sd_id)}
            />
          ) : null}

          {sd_activePage === 'Клиенты' && !sd_openClient ? (
            <SdClientsPage
              sd_mode={sd_viewModes.Клиенты}
              sd_setMode={(sd_mode) => sd_setViewMode('Клиенты', sd_mode)}
              sd_clients={sd_clients}
              sd_projects={sd_projects}
              sd_sortEnabled={sd_sortEnabled}
              sd_onCreate={() => sd_openCreate('client')}
              sd_onOpen={(sd_id) => {
                setSdOpenClientId(sd_id);
                setSdOpenProjectId(null);
                setSdSortEnabled(false);
              }}
              sd_onEdit={(sd_id) => sd_openEdit('client', sd_id)}
              sd_onDelete={(sd_id) => sd_openDelete('client', sd_id)}
              sd_onReorder={(sd_fromId, sd_toId) => setSdClients((sd_prev) => sd_moveEntity(sd_prev, sd_fromId, sd_toId))}
            />
          ) : null}

          {sd_activePage === 'Задачи' ? (
            <SdTasksPage
              sd_mode={sd_viewModes.Задачи}
              sd_setMode={(sd_mode) => sd_setViewMode('Задачи', sd_mode)}
              sd_tasks={sd_tasks}
              sd_projectNameById={(sd_id) => sd_projectMap.get(sd_id)?.title ?? 'Не задан'}
              sd_sortEnabled={sd_sortEnabled}
              sd_onCreate={() => sd_openCreate('task')}
              sd_onEdit={(sd_id) => sd_openEdit('task', sd_id)}
              sd_onDelete={(sd_id) => sd_openDelete('task', sd_id)}
              sd_onToggleStatus={sd_toggleTaskDone}
              sd_onReorder={(sd_fromId, sd_toId) => setSdTasks((sd_prev) => sd_moveEntity(sd_prev, sd_fromId, sd_toId))}
            />
          ) : null}

          {sd_activePage === 'Напоминания' ? (
            <SdRemindersPage
              sd_mode={sd_viewModes.Напоминания}
              sd_setMode={(sd_mode) => sd_setViewMode('Напоминания', sd_mode)}
              sd_reminders={sd_reminders}
              sd_targetName={(sd_item) =>
                (sd_item.targetType === 'project'
                  ? sd_projectMap.get(sd_item.targetId)?.title
                  : sd_tasks.find((sd_task) => sd_task.id === sd_item.targetId)?.title) ?? 'Не задано'
              }
              sd_sortEnabled={sd_sortEnabled}
              sd_onCreate={() => sd_openCreate('reminder')}
              sd_onEdit={(sd_id) => sd_openEdit('reminder', sd_id)}
              sd_onDelete={(sd_id) => sd_openDelete('reminder', sd_id)}
              sd_onReorder={(sd_fromId, sd_toId) => setSdReminders((sd_prev) => sd_moveEntity(sd_prev, sd_fromId, sd_toId))}
            />
          ) : null}

          {sd_activePage === 'Бюджет' ? (
            <SdBudgetPage
              sd_projects={sd_projects}
              sd_clientNameById={(sd_id) => sd_clientMap.get(sd_id)?.name ?? 'Не задан'}
              sd_onEditProject={(sd_id) => sd_openEdit('project', sd_id)}
            />
          ) : null}

          <footer className="rounded-[24px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)] px-5 py-4 text-sm text-[var(--sd-text-secondary)] backdrop-blur-xl">
            {sd_isLoading ? 'Синхронизация данных...' : 'UI-слой CRM собран: дашборд, проекты, клиенты, задачи, напоминания и бюджет.'}
          </footer>
        </motion.main>
      </div>

      <SdGlobalSearch 
        sd_isOpen={sd_isSearchOpen} 
        sd_setOpen={setSdIsSearchOpen}
        sd_clients={sd_clients}
        sd_projects={sd_projects}
        sd_tasks={sd_tasks}
        sd_reminders={sd_reminders}
        sd_onSelectProject={(sd_id) => { setSdActivePage('Проекты'); setSdOpenProjectId(sd_id); setSdOpenClientId(null); }}
        sd_onSelectClient={(sd_id) => { setSdActivePage('Клиенты'); setSdOpenClientId(sd_id); setSdOpenProjectId(null); }}
        sd_onSelectTask={(sd_id) => sd_openEdit('task', sd_id)}
        sd_onSelectReminder={(sd_id) => sd_openEdit('reminder', sd_id)}
      />

      <SdEntityModal
        sd_modal={sd_modal}
        sd_projectDraft={sd_projectDraft}
        sd_clientDraft={sd_clientDraft}
        sd_taskDraft={sd_taskDraft}
        sd_reminderDraft={sd_reminderDraft}
        sd_clients={sd_clients}
        sd_setProjectDraft={setSdProjectDraft}
        sd_setClientDraft={setSdClientDraft}
        sd_setTaskDraft={setSdTaskDraft}
        sd_setReminderDraft={setSdReminderDraft}
        sd_closeModal={sd_closeModal}
        sd_saveModal={sd_saveModal}
        sd_deleteModal={sd_deleteModal}
      />
    </div>
  );
}

export default App;

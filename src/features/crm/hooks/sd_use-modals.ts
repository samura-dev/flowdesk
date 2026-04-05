import { useState } from 'react';
import { toast } from 'sonner';
import { sd_initialProjects } from '@/features/crm/sd_mock-data';
import { sd_makeId } from '@/features/crm/sd_utils';
import type { sd_Client, sd_Entity, sd_ModalState, sd_Project, sd_Reminder, sd_Task } from '@/features/crm/sd_types';

type UseSdModalsProps = {
  sd_clients: sd_Client[];
  sd_projects: sd_Project[];
  sd_tasks: sd_Task[];
  sd_reminders: sd_Reminder[];
  sd_createClient: (sd_record: sd_Client) => Promise<sd_Client>;
  sd_updateClient: (sd_id: string, sd_record: sd_Client) => Promise<sd_Client>;
  sd_deleteClient: (sd_id: string) => Promise<boolean>;
  sd_createProject: (sd_record: sd_Project) => Promise<sd_Project>;
  sd_updateProject: (sd_id: string, sd_record: sd_Project) => Promise<sd_Project>;
  sd_deleteProject: (sd_id: string) => Promise<boolean>;
  sd_createTask: (sd_record: sd_Task) => Promise<sd_Task>;
  sd_updateTask: (sd_id: string, sd_record: sd_Task) => Promise<sd_Task>;
  sd_deleteTask: (sd_id: string) => Promise<boolean>;
  sd_createReminder: (sd_record: sd_Reminder) => Promise<sd_Reminder>;
  sd_updateReminder: (sd_id: string, sd_record: sd_Reminder) => Promise<sd_Reminder>;
  sd_deleteReminder: (sd_id: string) => Promise<boolean>;
};

export function useSdModals(api: UseSdModalsProps) {
  const [sd_modal, setSdModal] = useState<sd_ModalState | null>(null);
  const [sd_projectDraft, setSdProjectDraft] = useState<sd_Project>(sd_initialProjects[0]);
  const [sd_clientDraft, setSdClientDraft] = useState<sd_Client>({ id: '', name: '', contact: '', notes: '' });
  const [sd_taskDraft, setSdTaskDraft] = useState<sd_Task>({
    id: '',
    title: '',
    projectId: '',
    status: 'К выполнению',
    priority: 'medium',
    due: '',
  });
  const [sd_reminderDraft, setSdReminderDraft] = useState<sd_Reminder>({
    id: '',
    text: '',
    targetType: 'project',
    targetId: '',
    dateTime: '',
  });

  const sd_showApiError = (sd_error: unknown, sd_action: string) => {
    if (typeof sd_error === 'object' && sd_error !== null) {
      const sd_any = sd_error as {
        message?: string;
        status?: number;
        url?: string;
        response?: { message?: string; data?: Record<string, { message?: string } | string | undefined> };
      };
      const sd_fields = sd_any.response?.data
        ? Object.values(sd_any.response.data)
            .map((sd_item) => (typeof sd_item === 'string' ? sd_item : sd_item?.message))
            .filter(Boolean)
            .join('\n')
        : '';
      const sd_isEmptyValidation =
        sd_any.status === 400 &&
        sd_any.message?.includes('Failed to create record') &&
        sd_any.response?.data &&
        Object.keys(sd_any.response.data).length === 0;
      const sd_isNotFoundOnPatch =
        sd_any.status === 404 &&
        typeof sd_any.url === 'string' &&
        sd_any.url.includes('/records/');
      const sd_responseDump = sd_any.response?.data ? `\n\nДетали:\n${JSON.stringify(sd_any.response.data, null, 2)}` : '';
      const sd_message = sd_fields || sd_any.response?.message || sd_any.message;
      if (sd_message) {
        const sd_hint = sd_isEmptyValidation
          ? '\n\nПодсказка: в PocketBase, скорее всего, закрыт createRule для этой коллекции. Открой коллекцию -> API Rules -> Create rule и временно очисть правило (или включи авторизацию в приложении).'
          : sd_isNotFoundOnPatch
            ? '\n\nПодсказка: PATCH 404 в PocketBase обычно означает закрытые viewRule/updateRule (PocketBase скрывает запись как "не найдено"). Открой коллекцию -> API Rules -> View/Update rule и поставь пустое правило.'
            : '';
        const sd_meta = sd_any.status || sd_any.url ? `\n\nКод: ${sd_any.status ?? 'n/a'}\nURL: ${sd_any.url ?? 'n/a'}` : '';
        toast.error(`Не удалось ${sd_action}:\n${sd_message}${sd_fields ? '' : sd_responseDump}${sd_meta}${sd_hint}`);
        return;
      }
      if (sd_any.message) {
        toast.error(`Не удалось ${sd_action}: ${sd_any.message}`);
        return;
      }
    }
    toast.error(`Произошла неизвестная ошибка (${sd_action}). Обратитесь к разработчику.`);
    console.error(`[FlowDesk] API Error while trying to ${sd_action}:`, sd_error);
  };

  const sd_openCreate = (sd_entity: sd_Entity) => {
    if (sd_entity === 'project') setSdProjectDraft({ id: sd_makeId('p'), title: '', clientId: api.sd_clients[0]?.id ?? '', status: 'Новый', deadline: '', budget: '0 ₽', budgetTotal: 0, description: '', stages: [], done: false });
    if (sd_entity === 'client') setSdClientDraft({ id: sd_makeId('c'), name: '', contact: '', notes: '' });
    if (sd_entity === 'task') setSdTaskDraft({ id: sd_makeId('t'), title: '', projectId: api.sd_projects[0]?.id ?? '', status: 'К выполнению', priority: 'medium', due: '' });
    if (sd_entity === 'reminder') setSdReminderDraft({ id: sd_makeId('r'), text: '', targetType: 'project', targetId: api.sd_projects[0]?.id ?? '', dateTime: '' });
    setSdModal({ entity: sd_entity, mode: 'create', id: null });
  };

  const sd_openEdit = (sd_entity: sd_Entity, sd_id: string) => {
    if (sd_entity === 'project') {
      const sd_item = api.sd_projects.find((sd_project) => sd_project.id === sd_id);
      if (!sd_item) return toast.error('Проект не найден в текущем списке.');
      setSdProjectDraft(sd_item);
    }
    if (sd_entity === 'client') {
      const sd_item = api.sd_clients.find((sd_client) => sd_client.id === sd_id);
      if (!sd_item) return toast.error('Клиент не найден в текущем списке.');
      setSdClientDraft(sd_item);
    }
    if (sd_entity === 'task') {
      const sd_item = api.sd_tasks.find((sd_task) => sd_task.id === sd_id);
      if (!sd_item) return toast.error('Задача не найдена в текущем списке.');
      setSdTaskDraft(sd_item);
    }
    if (sd_entity === 'reminder') {
      const sd_item = api.sd_reminders.find((sd_reminder) => sd_reminder.id === sd_id);
      if (!sd_item) return toast.error('Напоминание не найдено в текущем списке.');
      setSdReminderDraft(sd_item);
    }
    setSdModal({ entity: sd_entity, mode: 'edit', id: sd_id });
  };

  const sd_openDelete = (sd_entity: sd_Entity, sd_id: string) => setSdModal({ entity: sd_entity, mode: 'delete', id: sd_id });
  const sd_closeModal = () => setSdModal(null);

  const sd_saveModal = async () => {
    if (!sd_modal) return;
    try {
      if (sd_modal.entity === 'project') {
        if (sd_modal.mode === 'create') await api.sd_createProject(sd_projectDraft);
        if (sd_modal.mode === 'edit') await api.sd_updateProject(sd_projectDraft.id, sd_projectDraft);
      }
      if (sd_modal.entity === 'client') {
        if (sd_modal.mode === 'create') await api.sd_createClient(sd_clientDraft);
        if (sd_modal.mode === 'edit') await api.sd_updateClient(sd_clientDraft.id, sd_clientDraft);
      }
      if (sd_modal.entity === 'task') {
        if (sd_modal.mode === 'create') await api.sd_createTask(sd_taskDraft);
        if (sd_modal.mode === 'edit') await api.sd_updateTask(sd_taskDraft.id, sd_taskDraft);
      }
      if (sd_modal.entity === 'reminder') {
        if (sd_modal.mode === 'create') await api.sd_createReminder(sd_reminderDraft);
        if (sd_modal.mode === 'edit') await api.sd_updateReminder(sd_reminderDraft.id, sd_reminderDraft);
      }
      sd_closeModal();
    } catch (sd_error) {
      sd_showApiError(sd_error, 'сохранить запись');
    }
  };

  const sd_deleteModal = async () => {
    if (!sd_modal?.id) return;
    try {
      if (sd_modal.entity === 'project') await api.sd_deleteProject(sd_modal.id);
      if (sd_modal.entity === 'client') await api.sd_deleteClient(sd_modal.id);
      if (sd_modal.entity === 'task') await api.sd_deleteTask(sd_modal.id);
      if (sd_modal.entity === 'reminder') await api.sd_deleteReminder(sd_modal.id);
      sd_closeModal();
    } catch (sd_error) {
      sd_showApiError(sd_error, 'удалить запись');
    }
  };

  return {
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
  };
}

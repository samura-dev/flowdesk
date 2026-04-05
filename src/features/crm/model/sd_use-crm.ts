import { useCallback, useEffect, useMemo, useState } from 'react';
import { sd_getCrmRepository } from '@/features/crm/model/sd_crm-repository.factory';
import {
  sd_initialClients,
  sd_initialProjects,
  sd_initialReminders,
  sd_initialTasks,
} from '@/features/crm/sd_mock-data';
import type { sd_Client, sd_Project, sd_Reminder, sd_Task } from '@/features/crm/sd_types';

export function useSdCrmData() {
  const sd_repository = useMemo(() => sd_getCrmRepository(), []);
  const [sd_clients, setSdClients] = useState<sd_Client[]>(sd_initialClients);
  const [sd_projects, setSdProjects] = useState<sd_Project[]>(sd_initialProjects);
  const [sd_tasks, setSdTasks] = useState<sd_Task[]>(sd_initialTasks);
  const [sd_reminders, setSdReminders] = useState<sd_Reminder[]>(sd_initialReminders);
  const [sd_isLoading, setSdIsLoading] = useState(false);

  const sd_reload = useCallback(async () => {
    setSdIsLoading(true);
    try {
      const [sd_clientsResult, sd_projectsResult, sd_tasksResult, sd_remindersResult] = await Promise.allSettled([
        sd_repository.sd_listClients(),
        sd_repository.sd_listProjects(),
        sd_repository.sd_listTasks(),
        sd_repository.sd_listReminders(),
      ]);

      // Держим частичную синхронизацию: падение одной коллекции не должно "глушить" остальные.
      if (sd_clientsResult.status === 'fulfilled') setSdClients(sd_clientsResult.value);
      if (sd_projectsResult.status === 'fulfilled') setSdProjects(sd_projectsResult.value);
      if (sd_tasksResult.status === 'fulfilled') setSdTasks(sd_tasksResult.value);
      if (sd_remindersResult.status === 'fulfilled') setSdReminders(sd_remindersResult.value);
    } finally {
      setSdIsLoading(false);
    }
  }, [sd_repository]);

  useEffect(() => {
    void sd_reload();
  }, [sd_reload]);

  const sd_createClient = useCallback(
    async (sd_payload: Omit<sd_Client, 'id'> & { id?: string }) => {
      await sd_repository.sd_createClient(sd_payload);
      await sd_reload();
    },
    [sd_reload, sd_repository],
  );

  const sd_updateClient = useCallback(
    async (sd_id: string, sd_payload: Partial<sd_Client>) => {
      await sd_repository.sd_updateClient(sd_id, sd_payload);
      await sd_reload();
    },
    [sd_reload, sd_repository],
  );

  const sd_deleteClient = useCallback(
    async (sd_id: string) => {
      await sd_repository.sd_deleteClient(sd_id);
      await sd_reload();
    },
    [sd_reload, sd_repository],
  );

  const sd_createProject = useCallback(
    async (sd_payload: Omit<sd_Project, 'id'> & { id?: string }) => {
      await sd_repository.sd_createProject(sd_payload);
      await sd_reload();
    },
    [sd_reload, sd_repository],
  );

  const sd_updateProject = useCallback(
    async (sd_id: string, sd_payload: Partial<sd_Project>) => {
      await sd_repository.sd_updateProject(sd_id, sd_payload);
      await sd_reload();
    },
    [sd_reload, sd_repository],
  );

  const sd_deleteProject = useCallback(
    async (sd_id: string) => {
      await sd_repository.sd_deleteProject(sd_id);
      await sd_reload();
    },
    [sd_reload, sd_repository],
  );

  const sd_createTask = useCallback(
    async (sd_payload: Omit<sd_Task, 'id'> & { id?: string }) => {
      await sd_repository.sd_createTask(sd_payload);
      await sd_reload();
    },
    [sd_reload, sd_repository],
  );

  const sd_updateTask = useCallback(
    async (sd_id: string, sd_payload: Partial<sd_Task>) => {
      await sd_repository.sd_updateTask(sd_id, sd_payload);
      await sd_reload();
    },
    [sd_reload, sd_repository],
  );

  const sd_deleteTask = useCallback(
    async (sd_id: string) => {
      await sd_repository.sd_deleteTask(sd_id);
      await sd_reload();
    },
    [sd_reload, sd_repository],
  );

  const sd_createReminder = useCallback(
    async (sd_payload: Omit<sd_Reminder, 'id'> & { id?: string }) => {
      await sd_repository.sd_createReminder(sd_payload);
      await sd_reload();
    },
    [sd_reload, sd_repository],
  );

  const sd_updateReminder = useCallback(
    async (sd_id: string, sd_payload: Partial<sd_Reminder>) => {
      await sd_repository.sd_updateReminder(sd_id, sd_payload);
      await sd_reload();
    },
    [sd_reload, sd_repository],
  );

  const sd_deleteReminder = useCallback(
    async (sd_id: string) => {
      await sd_repository.sd_deleteReminder(sd_id);
      await sd_reload();
    },
    [sd_reload, sd_repository],
  );

  return {
    sd_clients,
    sd_projects,
    sd_tasks,
    sd_reminders,
    sd_isLoading,
    setSdClients,
    setSdProjects,
    setSdTasks,
    setSdReminders,
    sd_reload,
    sd_createClient,
    sd_updateClient,
    sd_deleteClient,
    sd_createProject,
    sd_updateProject,
    sd_deleteProject,
    sd_createTask,
    sd_updateTask,
    sd_deleteTask,
    sd_createReminder,
    sd_updateReminder,
    sd_deleteReminder,
  };
}

import { useMemo } from 'react';
import { sd_statsIcons } from '@/features/crm/sd_mock-data';
import type { sd_Client, sd_Project, sd_Reminder, sd_Task } from '@/features/crm/sd_types';

export function useSdAppDerivations({
  sd_clients,
  sd_projects,
  sd_tasks,
  sd_reminders,
  sd_openProjectId,
  sd_openClientId,
}: {
  sd_clients: sd_Client[];
  sd_projects: sd_Project[];
  sd_tasks: sd_Task[];
  sd_reminders: sd_Reminder[];
  sd_openProjectId: string | null;
  sd_openClientId: string | null;
}) {
  const sd_clientMap = useMemo(() => new Map(sd_clients.map((sd_client) => [sd_client.id, sd_client])), [sd_clients]);
  const sd_projectMap = useMemo(() => new Map(sd_projects.map((sd_project) => [sd_project.id, sd_project])), [sd_projects]);
  
  const sd_activeProjects = useMemo(() => sd_projects.filter((sd_project) => !sd_project.done), [sd_projects]);
  
  const sd_openProject = useMemo(
    () => sd_projects.find((sd_project) => sd_project.id === sd_openProjectId) ?? null,
    [sd_openProjectId, sd_projects],
  );
  
  const sd_openClient = useMemo(
    () => sd_clients.find((sd_client) => sd_client.id === sd_openClientId) ?? null,
    [sd_clients, sd_openClientId],
  );
  
  const sd_openClientProjects = useMemo(
    () => (sd_openClient ? sd_projects.filter((sd_project) => sd_project.clientId === sd_openClient.id) : []),
    [sd_openClient, sd_projects],
  );
  
  const sd_openProjectTasks = useMemo(
    () => (sd_openProject ? sd_tasks.filter((sd_task) => sd_task.projectId === sd_openProject.id) : []),
    [sd_openProject, sd_tasks],
  );
  
  const sd_openProjectTaskIds = useMemo(() => new Set(sd_openProjectTasks.map((sd_task) => sd_task.id)), [sd_openProjectTasks]);
  
  const sd_openProjectReminders = useMemo(
    () =>
      sd_openProject
        ? sd_reminders.filter(
            (sd_reminder) =>
              (sd_reminder.targetType === 'project' && sd_reminder.targetId === sd_openProject.id) ||
              (sd_reminder.targetType === 'task' && sd_openProjectTaskIds.has(sd_reminder.targetId)),
          )
        : [],
    [sd_openProject, sd_openProjectTaskIds, sd_reminders],
  );

  const sd_stats = useMemo(
    () => [
      { label: 'Активные проекты', value: String(sd_activeProjects.length).padStart(2, '0'), note: 'В работе сейчас', icon: sd_statsIcons.projects },
      { label: 'Задачи на сегодня', value: String(sd_tasks.filter((sd_task) => sd_task.due === 'сегодня').length).padStart(2, '0'), note: 'Приоритетные задачи', icon: sd_statsIcons.tasks },
      { label: 'Клиенты', value: String(sd_clients.length).padStart(2, '0'), note: 'Активная база', icon: sd_statsIcons.clients },
      { label: 'Напоминания', value: String(sd_reminders.length).padStart(2, '0'), note: `Следующее: ${sd_reminders[0]?.dateTime ?? 'нет'}`, icon: sd_statsIcons.reminders },
    ],
    [sd_activeProjects.length, sd_clients.length, sd_reminders, sd_tasks],
  );

  return {
    sd_clientMap,
    sd_projectMap,
    sd_activeProjects,
    sd_openProject,
    sd_openClient,
    sd_openClientProjects,
    sd_openProjectTasks,
    sd_openProjectReminders,
    sd_stats,
  };
}

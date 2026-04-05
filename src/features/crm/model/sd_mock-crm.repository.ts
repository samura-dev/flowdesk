import type { sd_CrmRepository, sd_CreatePayload } from '@/entities/sd_crm-repository';
import {
  sd_initialClients,
  sd_initialProjects,
  sd_initialReminders,
  sd_initialTasks,
} from '@/features/crm/sd_mock-data';
import type { sd_Client, sd_Project, sd_Reminder, sd_Task } from '@/features/crm/sd_types';
import { sd_makeId } from '@/features/crm/sd_utils';

export class SdMockCrmRepository implements sd_CrmRepository {
  private sd_clients = [...sd_initialClients];
  private sd_projects = [...sd_initialProjects];
  private sd_tasks = [...sd_initialTasks];
  private sd_reminders = [...sd_initialReminders];

  async sd_listClients() {
    return [...this.sd_clients];
  }
  async sd_createClient(sd_payload: sd_CreatePayload<sd_Client>) {
    const sd_item = { ...sd_payload, id: sd_payload.id ?? sd_makeId('c') } as sd_Client;
    this.sd_clients = [sd_item, ...this.sd_clients];
    return sd_item;
  }
  async sd_updateClient(sd_id: string, sd_payload: Partial<sd_Client>) {
    let sd_updated = this.sd_clients.find((sd_client) => sd_client.id === sd_id) as sd_Client;
    this.sd_clients = this.sd_clients.map((sd_client) => {
      if (sd_client.id !== sd_id) return sd_client;
      sd_updated = { ...sd_client, ...sd_payload };
      return sd_updated;
    });
    return sd_updated;
  }
  async sd_deleteClient(sd_id: string) {
    this.sd_clients = this.sd_clients.filter((sd_client) => sd_client.id !== sd_id);
  }

  async sd_listProjects() {
    return [...this.sd_projects];
  }
  async sd_createProject(sd_payload: sd_CreatePayload<sd_Project>) {
    const sd_item = { ...sd_payload, id: sd_payload.id ?? sd_makeId('p') } as sd_Project;
    this.sd_projects = [sd_item, ...this.sd_projects];
    return sd_item;
  }
  async sd_updateProject(sd_id: string, sd_payload: Partial<sd_Project>) {
    let sd_updated = this.sd_projects.find((sd_project) => sd_project.id === sd_id) as sd_Project;
    this.sd_projects = this.sd_projects.map((sd_project) => {
      if (sd_project.id !== sd_id) return sd_project;
      sd_updated = { ...sd_project, ...sd_payload };
      return sd_updated;
    });
    return sd_updated;
  }
  async sd_deleteProject(sd_id: string) {
    this.sd_projects = this.sd_projects.filter((sd_project) => sd_project.id !== sd_id);
    this.sd_tasks = this.sd_tasks.filter((sd_task) => sd_task.projectId !== sd_id);
    this.sd_reminders = this.sd_reminders.filter((sd_reminder) => !(sd_reminder.targetType === 'project' && sd_reminder.targetId === sd_id));
  }

  async sd_listTasks() {
    return [...this.sd_tasks];
  }
  async sd_createTask(sd_payload: sd_CreatePayload<sd_Task>) {
    const sd_item = { ...sd_payload, id: sd_payload.id ?? sd_makeId('t') } as sd_Task;
    this.sd_tasks = [sd_item, ...this.sd_tasks];
    return sd_item;
  }
  async sd_updateTask(sd_id: string, sd_payload: Partial<sd_Task>) {
    let sd_updated = this.sd_tasks.find((sd_task) => sd_task.id === sd_id) as sd_Task;
    this.sd_tasks = this.sd_tasks.map((sd_task) => {
      if (sd_task.id !== sd_id) return sd_task;
      sd_updated = { ...sd_task, ...sd_payload };
      return sd_updated;
    });
    return sd_updated;
  }
  async sd_deleteTask(sd_id: string) {
    this.sd_tasks = this.sd_tasks.filter((sd_task) => sd_task.id !== sd_id);
    this.sd_reminders = this.sd_reminders.filter((sd_reminder) => !(sd_reminder.targetType === 'task' && sd_reminder.targetId === sd_id));
  }

  async sd_listReminders() {
    return [...this.sd_reminders];
  }
  async sd_createReminder(sd_payload: sd_CreatePayload<sd_Reminder>) {
    const sd_item = { ...sd_payload, id: sd_payload.id ?? sd_makeId('r') } as sd_Reminder;
    this.sd_reminders = [sd_item, ...this.sd_reminders];
    return sd_item;
  }
  async sd_updateReminder(sd_id: string, sd_payload: Partial<sd_Reminder>) {
    let sd_updated = this.sd_reminders.find((sd_reminder) => sd_reminder.id === sd_id) as sd_Reminder;
    this.sd_reminders = this.sd_reminders.map((sd_reminder) => {
      if (sd_reminder.id !== sd_id) return sd_reminder;
      sd_updated = { ...sd_reminder, ...sd_payload };
      return sd_updated;
    });
    return sd_updated;
  }
  async sd_deleteReminder(sd_id: string) {
    this.sd_reminders = this.sd_reminders.filter((sd_reminder) => sd_reminder.id !== sd_id);
  }
}


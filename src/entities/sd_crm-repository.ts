import type { sd_Client, sd_Project, sd_Reminder, sd_Task } from '@/features/crm/sd_types';

export type sd_CreatePayload<T extends { id: string }> = Omit<T, 'id'> & { id?: string };

export interface sd_CrmRepository {
  sd_listClients(): Promise<sd_Client[]>;
  sd_createClient(sd_payload: sd_CreatePayload<sd_Client>): Promise<sd_Client>;
  sd_updateClient(sd_id: string, sd_payload: Partial<sd_Client>): Promise<sd_Client>;
  sd_deleteClient(sd_id: string): Promise<void>;

  sd_listProjects(): Promise<sd_Project[]>;
  sd_createProject(sd_payload: sd_CreatePayload<sd_Project>): Promise<sd_Project>;
  sd_updateProject(sd_id: string, sd_payload: Partial<sd_Project>): Promise<sd_Project>;
  sd_deleteProject(sd_id: string): Promise<void>;

  sd_listTasks(): Promise<sd_Task[]>;
  sd_createTask(sd_payload: sd_CreatePayload<sd_Task>): Promise<sd_Task>;
  sd_updateTask(sd_id: string, sd_payload: Partial<sd_Task>): Promise<sd_Task>;
  sd_deleteTask(sd_id: string): Promise<void>;

  sd_listReminders(): Promise<sd_Reminder[]>;
  sd_createReminder(sd_payload: sd_CreatePayload<sd_Reminder>): Promise<sd_Reminder>;
  sd_updateReminder(sd_id: string, sd_payload: Partial<sd_Reminder>): Promise<sd_Reminder>;
  sd_deleteReminder(sd_id: string): Promise<void>;
}


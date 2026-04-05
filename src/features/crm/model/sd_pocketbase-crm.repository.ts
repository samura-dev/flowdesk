import type { RecordModel } from 'pocketbase';
import type { sd_CrmRepository, sd_CreatePayload } from '@/entities/sd_crm-repository';
import { sd_pb } from '@/shared/api/sd_pocketbase-client';
import type { sd_Client, sd_Project, sd_Reminder, sd_Task } from '@/features/crm/sd_types';

const sd_collections = {
  clients: 'sd_clients',
  projects: 'sd_projects',
  tasks: 'sd_tasks',
  reminders: 'sd_reminders',
} as const;

function sd_toClient(sd_record: RecordModel): sd_Client {
  return {
    id: sd_record.id,
    name: String(sd_record.name ?? ''),
    contact: String(sd_record.contact ?? ''),
    notes: String(sd_record.notes ?? ''),
  };
}

function sd_toProject(sd_record: RecordModel): sd_Project {
  const sd_stages = Array.isArray(sd_record.stages) ? sd_record.stages : [];

  return {
    id: sd_record.id,
    title: String(sd_record.title ?? ''),
    clientId: String(sd_record.clientId ?? ''),
    status: String(sd_record.status ?? 'Новый') as sd_Project['status'],
    deadline: String(sd_record.deadline ?? ''),
    budget: String(sd_record.budget ?? '0 ₽'),
    budgetTotal: Number(sd_record.budgetTotal ?? 0),
    description: String(sd_record.description ?? ''),
    stages: sd_stages as sd_Project['stages'],
    done: Boolean(sd_record.done ?? false),
  };
}

function sd_toTask(sd_record: RecordModel): sd_Task {
  return {
    id: sd_record.id,
    title: String(sd_record.title ?? ''),
    projectId: String(sd_record.projectId ?? ''),
    status: String(sd_record.status ?? 'К выполнению') as sd_Task['status'],
    priority: String(sd_record.priority ?? 'medium') as sd_Task['priority'],
    due: String(sd_record.due ?? ''),
  };
}

function sd_toReminder(sd_record: RecordModel): sd_Reminder {
  return {
    id: sd_record.id,
    text: String(sd_record.text ?? ''),
    targetType: String(sd_record.targetType ?? 'project') as sd_Reminder['targetType'],
    targetId: String(sd_record.targetId ?? ''),
    dateTime: String(sd_record.dateTime ?? ''),
  };
}

export class SdPocketbaseCrmRepository implements sd_CrmRepository {
  private sd_stripId<T extends { id?: string }>(sd_payload: T): Omit<T, 'id'> {
    const sd_next = { ...sd_payload } as T;
    delete sd_next.id;
    return sd_next as Omit<T, 'id'>;
  }

  private sd_clientPayload(sd_payload: sd_CreatePayload<sd_Client> | Partial<sd_Client>, sd_withNotes = true) {
    const sd_base = this.sd_stripId(sd_payload as { id?: string; name?: string; contact?: string; notes?: string });
    return sd_withNotes
      ? { name: sd_base.name ?? '', contact: sd_base.contact ?? '', notes: sd_base.notes ?? '' }
      : { name: sd_base.name ?? '', contact: sd_base.contact ?? '' };
  }

  async sd_listClients() {
    const sd_records = await sd_pb.collection(sd_collections.clients).getFullList();
    return sd_records.map(sd_toClient);
  }
  async sd_createClient(sd_payload: sd_CreatePayload<sd_Client>) {
    try {
      const sd_record = await sd_pb.collection(sd_collections.clients).create(this.sd_clientPayload(sd_payload, true));
      return sd_toClient(sd_record);
    } catch {
      // Фолбэк для схемы без поля notes.
      const sd_record = await sd_pb.collection(sd_collections.clients).create(this.sd_clientPayload(sd_payload, false));
      return sd_toClient(sd_record);
    }
  }
  async sd_updateClient(sd_id: string, sd_payload: Partial<sd_Client>) {
    try {
      const sd_record = await sd_pb.collection(sd_collections.clients).update(sd_id, this.sd_clientPayload(sd_payload, true));
      return sd_toClient(sd_record);
    } catch {
      const sd_record = await sd_pb.collection(sd_collections.clients).update(sd_id, this.sd_clientPayload(sd_payload, false));
      return sd_toClient(sd_record);
    }
  }
  async sd_deleteClient(sd_id: string) {
    await sd_pb.collection(sd_collections.clients).delete(sd_id);
  }

  async sd_listProjects() {
    const sd_records = await sd_pb.collection(sd_collections.projects).getFullList();
    return sd_records.map(sd_toProject);
  }
  async sd_createProject(sd_payload: sd_CreatePayload<sd_Project>) {
    const sd_record = await sd_pb.collection(sd_collections.projects).create(this.sd_stripId(sd_payload));
    return sd_toProject(sd_record);
  }
  async sd_updateProject(sd_id: string, sd_payload: Partial<sd_Project>) {
    const sd_record = await sd_pb.collection(sd_collections.projects).update(sd_id, this.sd_stripId(sd_payload));
    return sd_toProject(sd_record);
  }
  async sd_deleteProject(sd_id: string) {
    await sd_pb.collection(sd_collections.projects).delete(sd_id);
  }

  async sd_listTasks() {
    const sd_records = await sd_pb.collection(sd_collections.tasks).getFullList();
    return sd_records.map(sd_toTask);
  }
  async sd_createTask(sd_payload: sd_CreatePayload<sd_Task>) {
    const sd_record = await sd_pb.collection(sd_collections.tasks).create(this.sd_stripId(sd_payload));
    return sd_toTask(sd_record);
  }
  async sd_updateTask(sd_id: string, sd_payload: Partial<sd_Task>) {
    const sd_record = await sd_pb.collection(sd_collections.tasks).update(sd_id, this.sd_stripId(sd_payload));
    return sd_toTask(sd_record);
  }
  async sd_deleteTask(sd_id: string) {
    await sd_pb.collection(sd_collections.tasks).delete(sd_id);
  }

  async sd_listReminders() {
    const sd_records = await sd_pb.collection(sd_collections.reminders).getFullList();
    return sd_records.map(sd_toReminder);
  }
  async sd_createReminder(sd_payload: sd_CreatePayload<sd_Reminder>) {
    const sd_record = await sd_pb.collection(sd_collections.reminders).create(this.sd_stripId(sd_payload));
    return sd_toReminder(sd_record);
  }
  async sd_updateReminder(sd_id: string, sd_payload: Partial<sd_Reminder>) {
    const sd_record = await sd_pb.collection(sd_collections.reminders).update(sd_id, this.sd_stripId(sd_payload));
    return sd_toReminder(sd_record);
  }
  async sd_deleteReminder(sd_id: string) {
    await sd_pb.collection(sd_collections.reminders).delete(sd_id);
  }
}

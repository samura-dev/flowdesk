import type {
  sd_BadgeVariant,
  sd_Entity,
  sd_ProjectStatus,
  sd_StageStatus,
  sd_TaskPriority,
  sd_TaskStatus,
} from '@/features/crm/sd_types';

export function sd_makeId(sd_prefix: string) {
  return `${sd_prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

export function sd_formatMoney(sd_amount: number) {
  return new Intl.NumberFormat('ru-RU').format(sd_amount);
}

export function sd_projectBadge(sd_status: sd_ProjectStatus): sd_BadgeVariant {
  if (sd_status === 'В работе') return 'accent';
  if (sd_status === 'Пауза') return 'warning';
  if (sd_status === 'Готово') return 'success';
  return 'neutral';
}

export function sd_taskBadge(sd_priority: sd_TaskPriority): sd_BadgeVariant {
  if (sd_priority === 'high') return 'danger';
  if (sd_priority === 'medium') return 'warning';
  return 'neutral';
}

export function sd_taskStatusBadge(sd_status: sd_TaskStatus): sd_BadgeVariant {
  if (sd_status === 'Готово') return 'success';
  if (sd_status === 'В работе') return 'accent';
  return 'neutral';
}

export function sd_stageBadge(sd_status: sd_StageStatus): sd_BadgeVariant {
  if (sd_status === 'получено') return 'success';
  if (sd_status === 'в работе') return 'accent';
  if (sd_status === 'просрочено') return 'danger';
  return 'warning';
}

export function sd_entityLabel(sd_entity: sd_Entity) {
  const sd_labels: Record<sd_Entity, string> = {
    project: 'проект',
    client: 'клиент',
    task: 'задача',
    reminder: 'напоминание',
  };
  return sd_labels[sd_entity];
}

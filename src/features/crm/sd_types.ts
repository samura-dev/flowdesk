import type { LucideIcon } from 'lucide-react';

export type sd_Page = 'Дашборд' | 'Проекты' | 'Клиенты' | 'Задачи' | 'Напоминания' | 'Бюджет';
export type sd_ViewMode = 'cards' | 'table';
export type sd_Entity = 'project' | 'client' | 'task' | 'reminder';
export type sd_ModalMode = 'create' | 'edit' | 'delete';
export type sd_BadgeVariant = 'neutral' | 'accent' | 'warning' | 'success' | 'danger';

export type sd_ProjectStatus = 'Новый' | 'В работе' | 'Пауза' | 'Готово';
export type sd_TaskStatus = 'К выполнению' | 'В работе' | 'Готово';
export type sd_TaskPriority = 'high' | 'medium' | 'low';
export type sd_StageStatus = 'получено' | 'в работе' | 'ожидает оплаты' | 'просрочено';

export type sd_ProjectStage = {
  id: string;
  title: string;
  amount: number;
  status: sd_StageStatus;
  due: string;
};

export type sd_Client = {
  id: string;
  name: string;
  contact: string;
  notes: string;
};

export type sd_Project = {
  id: string;
  title: string;
  clientId: string;
  status: sd_ProjectStatus;
  deadline: string;
  budget: string;
  budgetTotal: number;
  description: string;
  stages: sd_ProjectStage[];
  done: boolean;
};

export type sd_Task = {
  id: string;
  title: string;
  projectId: string;
  status: sd_TaskStatus;
  priority: sd_TaskPriority;
  due: string;
};

export type sd_Reminder = {
  id: string;
  text: string;
  targetType: 'project' | 'task';
  targetId: string;
  dateTime: string;
};

export type sd_ModalState = {
  entity: sd_Entity;
  mode: sd_ModalMode;
  id: string | null;
};

export type sd_NavItem = {
  label: sd_Page;
  icon: LucideIcon;
};

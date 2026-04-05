import { Bell, BriefcaseBusiness, FolderKanban, LayoutGrid, ListFilter, Users, WalletCards } from 'lucide-react';
import type { sd_Client, sd_NavItem, sd_Project, sd_Reminder, sd_Task } from '@/features/crm/sd_types';

export const sd_navigation: sd_NavItem[] = [
  { label: 'Дашборд', icon: LayoutGrid },
  { label: 'Проекты', icon: BriefcaseBusiness },
  { label: 'Клиенты', icon: Users },
  { label: 'Задачи', icon: ListFilter },
  { label: 'Напоминания', icon: Bell },
  { label: 'Бюджет', icon: WalletCards },
];

export const sd_initialClients: sd_Client[] = [
  { id: 'c-1', name: 'Lume', contact: '@lume_studio', notes: 'Еженедельный созвон по вторникам.' },
  { id: 'c-2', name: 'Finloop', contact: 'hello@finloop.io', notes: 'Быстрые правки, ответ в течение дня.' },
  { id: 'c-3', name: 'Atelier 9', contact: '+7 999 111-22-33', notes: 'Важно фиксировать этапы в заметках.' },
];

export const sd_initialProjects: sd_Project[] = [
  {
    id: 'p-1',
    title: 'Редизайн студии Lume',
    clientId: 'c-1',
    status: 'В работе',
    deadline: '12 апр',
    budget: '120 000 ₽',
    budgetTotal: 120000,
    description: 'Обновить сайт и дизайн-систему.',
    stages: [
      { id: 's-11', title: 'Бриф и структура', amount: 25000, status: 'получено', due: '28 мар' },
      { id: 's-12', title: 'UI-концепт', amount: 40000, status: 'в работе', due: '06 апр' },
      { id: 's-13', title: 'Финальная сборка', amount: 55000, status: 'ожидает оплаты', due: '15 апр' },
    ],
    done: false,
  },
  {
    id: 'p-2',
    title: 'Лендинг для Finloop',
    clientId: 'c-2',
    status: 'Новый',
    deadline: '18 апр',
    budget: '70 000 ₽',
    budgetTotal: 70000,
    description: 'Лендинг под запуск рекламы.',
    stages: [
      { id: 's-21', title: 'Прототип', amount: 20000, status: 'в работе', due: '09 апр' },
      { id: 's-22', title: 'Дизайн и адаптив', amount: 30000, status: 'ожидает оплаты', due: '14 апр' },
      { id: 's-23', title: 'Передача в разработку', amount: 20000, status: 'ожидает оплаты', due: '18 апр' },
    ],
    done: false,
  },
  {
    id: 'p-3',
    title: 'Портал для Atelier 9',
    clientId: 'c-3',
    status: 'Пауза',
    deadline: 'Без срока',
    budget: '210 000 ₽',
    budgetTotal: 210000,
    description: 'Личный кабинет и витрина проектов.',
    stages: [
      { id: 's-31', title: 'Исследование', amount: 50000, status: 'получено', due: '22 мар' },
      { id: 's-32', title: 'Карточки и фильтры', amount: 75000, status: 'просрочено', due: '30 мар' },
      { id: 's-33', title: 'Передача макетов', amount: 85000, status: 'ожидает оплаты', due: 'Без срока' },
    ],
    done: false,
  },
];

export const sd_initialTasks: sd_Task[] = [
  { id: 't-1', title: 'Согласовать moodboard', projectId: 'p-1', status: 'В работе', priority: 'high', due: 'сегодня' },
  { id: 't-2', title: 'Собрать mobile hero', projectId: 'p-2', status: 'К выполнению', priority: 'medium', due: 'завтра' },
  { id: 't-3', title: 'Обновить сетку карточек', projectId: 'p-3', status: 'Готово', priority: 'low', due: 'без срока' },
];

export const sd_initialReminders: sd_Reminder[] = [
  { id: 'r-1', text: 'Отправить презентацию', targetType: 'project', targetId: 'p-2', dateTime: '31 мар, 18:30' },
  { id: 'r-2', text: 'Созвон по прототипу', targetType: 'task', targetId: 't-1', dateTime: '01 апр, 11:00' },
  { id: 'r-3', text: 'Проверить правки клиента', targetType: 'project', targetId: 'p-1', dateTime: '02 апр, 15:00' },
];

export const sd_statsIcons = {
  projects: FolderKanban,
  tasks: LayoutGrid,
  clients: Users,
  reminders: Bell,
};

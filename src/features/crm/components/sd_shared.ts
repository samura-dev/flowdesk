import { LayoutGroup, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { ArrowLeft, ExternalLink, Pencil, Plus, Trash2 } from 'lucide-react';
import { SdBadge } from '@/components/ui/sd_badge';
import { SdButton } from '@/components/ui/sd_button';
import { SdCard, SdCardContent, SdCardDescription, SdCardHeader, SdCardTitle } from '@/components/ui/sd_card';
import { SdCheckbox } from '@/components/ui/sd_checkbox';
import { SdEmptyState } from '@/components/ui/sd_empty-state';
import {
  SdTable,
  SdTableCell,
  SdTableHead,
  SdTableHeader,
  SdTableRow,
} from '@/components/ui/sd_table';
import { SdTabs, SdTabsList, SdTabsTrigger } from '@/components/ui/sd_tabs';
import { useSdHoldSort } from '@/features/crm/hooks/sd_use-hold-sort';
import { SdViewToggle } from '@/features/crm/components/sd_view-toggle';
import { sd_formatMoney, sd_projectBadge, sd_stageBadge, sd_taskBadge, sd_taskStatusBadge } from '@/features/crm/sd_utils';
import type { sd_Client, sd_Project, sd_Reminder, sd_Task, sd_ViewMode } from '@/features/crm/sd_types';
import { sd_cn } from '@/lib/sd_cn';

export const sd_sortSpring = {
  type: 'spring',
  stiffness: 430,
  damping: 36,
  mass: 0.9,
} as const;

export const sd_tableRowClassName =
  'border-b border-[var(--sd-border-soft)] transition-colors hover:bg-[var(--sd-bg-hover)] data-[state=selected]:bg-[var(--sd-bg-active)]';

export const sd_getSortMotionClassName = (sd_isDragging: boolean, sd_isSortEnabled: boolean) =>
  sd_cn(
    'transition-shadow duration-200',
    sd_isSortEnabled && 'cursor-grab active:cursor-grabbing select-none',
    sd_isDragging && 'z-30 cursor-grabbing',
  );


export type sd_BaseSectionProps = {
  sd_mode: sd_ViewMode;
  sd_setMode: (sd_mode: sd_ViewMode) => void;
};


export type sd_ProjectsPageProps = sd_BaseSectionProps & {
  sd_projects: sd_Project[];
  sd_clientNameById: (sd_id: string) => string;
  sd_sortEnabled: boolean;
  sd_onCreate: () => void;
  sd_onOpen: (sd_id: string) => void;
  sd_onEdit: (sd_id: string) => void;
  sd_onDelete: (sd_id: string) => void;
  sd_onReorder: (sd_fromId: string, sd_toId: string) => void;
};


export type sd_ProjectDetailsPageProps = {
  sd_project: sd_Project;
  sd_clientName: string;
  sd_tasks: sd_Task[];
  sd_reminders: sd_Reminder[];
  sd_onBack: () => void;
  sd_onEditProject: (sd_id: string) => void;
  sd_onEditTask: (sd_id: string) => void;
  sd_onEditReminder: (sd_id: string) => void;
};


export type sd_ClientDetailsPageProps = {
  sd_client: sd_Client;
  sd_projects: sd_Project[];
  sd_tasks: sd_Task[];
  sd_reminders: sd_Reminder[];
  sd_onBack: () => void;
  sd_onOpenProject: (sd_id: string) => void;
  sd_onEditClient: (sd_id: string) => void;
};


export type sd_ClientsPageProps = sd_BaseSectionProps & {
  sd_clients: sd_Client[];
  sd_projects: sd_Project[];
  sd_sortEnabled: boolean;
  sd_onCreate: () => void;
  sd_onOpen: (sd_id: string) => void;
  sd_onEdit: (sd_id: string) => void;
  sd_onDelete: (sd_id: string) => void;
  sd_onReorder: (sd_fromId: string, sd_toId: string) => void;
};


export type sd_TasksPageProps = sd_BaseSectionProps & {
  sd_tasks: sd_Task[];
  sd_projectNameById: (sd_id: string) => string;
  sd_sortEnabled: boolean;
  sd_onCreate: () => void;
  sd_onEdit: (sd_id: string) => void;
  sd_onDelete: (sd_id: string) => void;
  sd_onToggleStatus: (sd_id: string, sd_done: boolean) => void;
  sd_onReorder: (sd_fromId: string, sd_toId: string) => void;
};

export const sd_priorityLabel: Record<'high' | 'medium' | 'low', string> = {
  high: 'Высокий',
  medium: 'Средний',
  low: 'Низкий',
};


export type sd_RemindersPageProps = sd_BaseSectionProps & {
  sd_reminders: sd_Reminder[];
  sd_targetName: (sd_item: sd_Reminder) => string;
  sd_sortEnabled: boolean;
  sd_onCreate: () => void;
  sd_onEdit: (sd_id: string) => void;
  sd_onDelete: (sd_id: string) => void;
  sd_onReorder: (sd_fromId: string, sd_toId: string) => void;
};


export type sd_BudgetPageProps = {
  sd_projects: sd_Project[];
  sd_clientNameById: (sd_id: string) => string;
  sd_onEditProject: (sd_id: string) => void;
};


export type sd_Period = '7d' | '1m' | '6m' | '1y';

export type sd_ChartPoint = { label: string; value: number };

export const sd_monthsRu = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
export const sd_weekDaysRu = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

export const sd_startOfDay = (sd_date: Date) => {
  const sd_result = new Date(sd_date);
  sd_result.setHours(0, 0, 0, 0);
  return sd_result;
};

export const sd_startOfWeek = (sd_date: Date) => {
  const sd_result = sd_startOfDay(sd_date);
  const sd_day = sd_result.getDay() || 7;
  sd_result.setDate(sd_result.getDate() - sd_day + 1);
  return sd_result;
};

export const sd_startOfMonth = (sd_date: Date) => new Date(sd_date.getFullYear(), sd_date.getMonth(), 1);
export const sd_parseRuDate = (sd_due: string, sd_now: Date): Date | null => {
  const sd_raw = sd_due.trim().toLowerCase();
  if (!sd_raw) return null;
  if (sd_raw === 'сегодня') return sd_startOfDay(sd_now);
  if (sd_raw === 'завтра') {
    const sd_next = sd_startOfDay(sd_now);
    sd_next.setDate(sd_next.getDate() + 1);
    return sd_next;
  }
  const sd_match = sd_raw.match(/^(\d{1,2})\s+([а-я]{3})$/i);
  if (!sd_match) return null;
  const sd_day = Number(sd_match[1]);
  const sd_monthIndex = sd_monthsRu.indexOf(sd_match[2].toLowerCase());
  if (sd_monthIndex === -1) return null;
  const sd_candidate = new Date(sd_now.getFullYear(), sd_monthIndex, sd_day);
  if (Number.isNaN(sd_candidate.getTime())) return null;
  // Если месяц уже сильно прошел, считаем, что это следующий год.
  if (sd_candidate.getMonth() < sd_now.getMonth() - 6) {
    sd_candidate.setFullYear(sd_candidate.getFullYear() + 1);
  }
  return sd_startOfDay(sd_candidate);
};

export const sd_makeBuckets = (sd_period: sd_Period, sd_anchorDate: Date): sd_ChartPoint[] => {
  if (sd_period === '7d') {
    const sd_start = sd_startOfWeek(sd_anchorDate);
    return Array.from({ length: 7 }, (_, sd_index) => {
      const sd_date = new Date(sd_start);
      sd_date.setDate(sd_start.getDate() + sd_index);
      return { label: sd_weekDaysRu[sd_date.getDay()], value: 0 };
    });
  }
  if (sd_period === '1m') {
    return Array.from({ length: 4 }, (_, sd_index) => ({
      label: `Нед ${sd_index + 1}`,
      value: 0,
    }));
  }
  if (sd_period === '6m') {
    return Array.from({ length: 6 }, (_, sd_index) => {
      const sd_date = new Date(sd_anchorDate.getFullYear(), sd_anchorDate.getMonth() - (5 - sd_index), 1);
      return { label: `${sd_monthsRu[sd_date.getMonth()]}`, value: 0 };
    });
  }
  return Array.from({ length: 4 }, (_, sd_index) => {
    const sd_quarterNumber = sd_index + 1;
    return { label: `Кв${sd_quarterNumber}`, value: 0 };
  });
};

export const sd_getBucketIndex = (sd_period: sd_Period, sd_date: Date, sd_anchorDate: Date): number | null => {
  const sd_value = sd_startOfDay(sd_date).getTime();
  if (sd_period === '7d') {
    const sd_start = sd_startOfWeek(sd_anchorDate).getTime();
    const sd_diffDays = Math.floor((sd_value - sd_start) / 86400000);
    return sd_diffDays >= 0 && sd_diffDays < 7 ? sd_diffDays : null;
  }
  if (sd_period === '1m') {
    if (sd_date.getMonth() !== sd_anchorDate.getMonth() || sd_date.getFullYear() !== sd_anchorDate.getFullYear()) return null;
    return Math.min(3, Math.floor((sd_date.getDate() - 1) / 7));
  }
  if (sd_period === '6m') {
    const sd_anchorStart = sd_startOfMonth(sd_anchorDate);
    const sd_dateStart = sd_startOfMonth(sd_date);
    const sd_diffMonths =
      (sd_anchorStart.getFullYear() - sd_dateStart.getFullYear()) * 12 + (sd_anchorStart.getMonth() - sd_dateStart.getMonth());
    return sd_diffMonths >= 0 && sd_diffMonths < 6 ? 5 - sd_diffMonths : null;
  }
  if (sd_date.getFullYear() !== sd_anchorDate.getFullYear()) return null;
  return Math.floor(sd_date.getMonth() / 3);
};

export const sd_prevPeriodAnchor = (sd_period: sd_Period, sd_anchorDate: Date) => {
  if (sd_period === '7d') {
    const sd_prev = sd_startOfWeek(sd_anchorDate);
    sd_prev.setDate(sd_prev.getDate() - 7);
    return sd_prev;
  }
  if (sd_period === '1m') return new Date(sd_anchorDate.getFullYear(), sd_anchorDate.getMonth() - 1, 1);
  if (sd_period === '6m') return new Date(sd_anchorDate.getFullYear(), sd_anchorDate.getMonth() - 6, 1);
  return new Date(sd_anchorDate.getFullYear() - 1, 0, 1);
};


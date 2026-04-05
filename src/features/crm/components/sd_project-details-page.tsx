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

const sd_sortSpring = {
  type: 'spring',
  stiffness: 430,
  damping: 36,
  mass: 0.9,
} as const;

const sd_tableRowClassName =
  'border-b border-[var(--sd-border-soft)] transition-colors hover:bg-[var(--sd-bg-hover)] data-[state=selected]:bg-[var(--sd-bg-active)]';

const sd_getSortMotionClassName = (sd_isDragging: boolean, sd_isSortEnabled: boolean) =>
  sd_cn(
    'transition-shadow duration-200',
    sd_isSortEnabled && 'cursor-grab active:cursor-grabbing select-none',
    sd_isDragging && 'z-30 cursor-grabbing',
  );


import { sd_sortSpring, sd_tableRowClassName, sd_getSortMotionClassName, sd_BaseSectionProps } from './sd_shared';

export function SdProjectDetailsPage({
  sd_project,
  sd_clientName,
  sd_tasks,
  sd_reminders,
  sd_onBack,
  sd_onEditProject,
  sd_onEditTask,
  sd_onEditReminder,
}: sd_ProjectDetailsPageProps) {
  const sd_doneTasks = sd_tasks.filter((sd_task) => sd_task.status === 'Готово').length;

  return (
    <div className="space-y-5">
      <SdCard>
        <SdCardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
          <div className="space-y-2">
            <SdButton variant="ghost" size="sm" onClick={sd_onBack}>
              <ArrowLeft className="h-4 w-4" />
              Назад к проектам
            </SdButton>
            <SdCardTitle>{sd_project.title}</SdCardTitle>
            <SdCardDescription>
              {sd_clientName} • {sd_project.status} • {sd_project.deadline || 'Без срока'} • {sd_project.budget}
            </SdCardDescription>
          </div>
          <SdButton variant="secondary" onClick={() => sd_onEditProject(sd_project.id)}>
            <Pencil className="h-4 w-4" />
            Редактировать проект
          </SdButton>
        </SdCardHeader>
      </SdCard>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <SdCard>
          <SdCardContent className="pt-5">
            <p className="text-sm text-[var(--sd-text-secondary)]">Этапов</p>
            <p className="sd_heading mt-2 text-3xl">{String(sd_project.stages.length).padStart(2, '0')}</p>
          </SdCardContent>
        </SdCard>
        <SdCard>
          <SdCardContent className="pt-5">
            <p className="text-sm text-[var(--sd-text-secondary)]">Задач</p>
            <p className="sd_heading mt-2 text-3xl">{String(sd_tasks.length).padStart(2, '0')}</p>
            <p className="mt-1 text-xs text-[var(--sd-text-secondary)]">Готово: {sd_doneTasks}</p>
          </SdCardContent>
        </SdCard>
        <SdCard>
          <SdCardContent className="pt-5">
            <p className="text-sm text-[var(--sd-text-secondary)]">Напоминаний</p>
            <p className="sd_heading mt-2 text-3xl">{String(sd_reminders.length).padStart(2, '0')}</p>
          </SdCardContent>
        </SdCard>
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <SdCard>
          <SdCardHeader>
            <SdCardTitle>Этапы проекта</SdCardTitle>
            <SdCardDescription>Бюджет и статусы этапов.</SdCardDescription>
          </SdCardHeader>
          <SdCardContent className="space-y-3">
            {sd_project.stages.length === 0 ? (
              <SdEmptyState
                title="Этапов пока нет"
                description="Добавь этапы в форме редактирования проекта."
                actionText="Редактировать проект"
                onAction={() => sd_onEditProject(sd_project.id)}
              />
            ) : (
              sd_project.stages.map((sd_stage) => (
                <div key={sd_stage.id} className="rounded-[14px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)] p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium">{sd_stage.title}</p>
                    <SdBadge variant={sd_stageBadge(sd_stage.status)}>{sd_stage.status}</SdBadge>
                  </div>
                  <p className="mt-1 text-sm text-[var(--sd-text-secondary)]">Сумма: {sd_formatMoney(sd_stage.amount)} ₽</p>
                  <p className="text-sm text-[var(--sd-text-secondary)]">Срок: {sd_stage.due || 'Без срока'}</p>
                </div>
              ))
            )}
          </SdCardContent>
        </SdCard>

        <SdCard>
          <SdCardHeader>
            <SdCardTitle>Задачи проекта</SdCardTitle>
            <SdCardDescription>Оперативный список задач по проекту.</SdCardDescription>
          </SdCardHeader>
          <SdCardContent className="space-y-3">
            {sd_tasks.length === 0 ? (
              <SdEmptyState title="Задач пока нет" description="Создай задачу и привяжи к этому проекту." />
            ) : (
              sd_tasks.map((sd_task) => (
                <div key={sd_task.id} className="rounded-[14px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)] p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium">{sd_task.title}</p>
                    <SdBadge variant={sd_taskStatusBadge(sd_task.status)}>{sd_task.status}</SdBadge>
                  </div>
                  <p className="mt-1 text-sm text-[var(--sd-text-secondary)]">
                    Приоритет: {sd_task.priority === 'high' ? 'Высокий' : sd_task.priority === 'medium' ? 'Средний' : 'Низкий'}
                  </p>
                  <p className="text-sm text-[var(--sd-text-secondary)]">Срок: {sd_task.due || 'Без срока'}</p>
                  <div className="mt-2">
                    <SdButton size="sm" variant="ghost" onClick={() => sd_onEditTask(sd_task.id)}>
                      <Pencil className="h-4 w-4" />
                      Редактировать задачу
                    </SdButton>
                  </div>
                </div>
              ))
            )}
          </SdCardContent>
        </SdCard>
      </section>

      <SdCard>
        <SdCardHeader>
          <SdCardTitle>Напоминания проекта</SdCardTitle>
          <SdCardDescription>Связанные напоминания по проекту и его задачам.</SdCardDescription>
        </SdCardHeader>
        <SdCardContent className="space-y-3">
          {sd_reminders.length === 0 ? (
            <SdEmptyState title="Нет напоминаний" description="Добавь напоминание и привяжи его к задаче или проекту." />
          ) : (
            sd_reminders.map((sd_reminder) => (
              <div key={sd_reminder.id} className="rounded-[14px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)] p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{sd_reminder.text}</p>
                  <SdBadge variant="accent">{sd_reminder.dateTime}</SdBadge>
                </div>
                <div className="mt-2">
                  <SdButton size="sm" variant="ghost" onClick={() => sd_onEditReminder(sd_reminder.id)}>
                    <Pencil className="h-4 w-4" />
                    Редактировать напоминание
                  </SdButton>
                </div>
              </div>
            ))
          )}
        </SdCardContent>
      </SdCard>
    </div>
  );
}


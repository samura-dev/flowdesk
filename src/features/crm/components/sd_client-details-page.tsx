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

export function SdClientDetailsPage({
  sd_client,
  sd_projects,
  sd_tasks,
  sd_reminders,
  sd_onBack,
  sd_onOpenProject,
  sd_onEditClient,
}: sd_ClientDetailsPageProps) {
  const sd_projectIds = new Set(sd_projects.map((sd_project) => sd_project.id));
  const sd_relatedTasks = sd_tasks.filter((sd_task) => sd_projectIds.has(sd_task.projectId));
  const sd_relatedTaskIds = new Set(sd_relatedTasks.map((sd_task) => sd_task.id));
  const sd_relatedReminders = sd_reminders.filter(
    (sd_reminder) =>
      (sd_reminder.targetType === 'project' && sd_projectIds.has(sd_reminder.targetId)) ||
      (sd_reminder.targetType === 'task' && sd_relatedTaskIds.has(sd_reminder.targetId)),
  );

  return (
    <div className="space-y-5">
      <SdCard>
        <SdCardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
          <div className="space-y-2">
            <SdButton variant="ghost" size="sm" onClick={sd_onBack}>
              <ArrowLeft className="h-4 w-4" />
              Назад к клиентам
            </SdButton>
            <SdCardTitle>{sd_client.name}</SdCardTitle>
            <SdCardDescription>{sd_client.contact}</SdCardDescription>
          </div>
          <SdButton variant="secondary" onClick={() => sd_onEditClient(sd_client.id)}>
            <Pencil className="h-4 w-4" />
            Редактировать клиента
          </SdButton>
        </SdCardHeader>
        <SdCardContent>
          <p className="text-sm text-[var(--sd-text-secondary)]">{sd_client.notes || 'Заметок пока нет.'}</p>
        </SdCardContent>
      </SdCard>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <SdCard>
          <SdCardContent className="pt-5">
            <p className="text-sm text-[var(--sd-text-secondary)]">Проектов</p>
            <p className="sd_heading mt-2 text-3xl">{String(sd_projects.length).padStart(2, '0')}</p>
          </SdCardContent>
        </SdCard>
        <SdCard>
          <SdCardContent className="pt-5">
            <p className="text-sm text-[var(--sd-text-secondary)]">Задач</p>
            <p className="sd_heading mt-2 text-3xl">{String(sd_relatedTasks.length).padStart(2, '0')}</p>
          </SdCardContent>
        </SdCard>
        <SdCard>
          <SdCardContent className="pt-5">
            <p className="text-sm text-[var(--sd-text-secondary)]">Напоминаний</p>
            <p className="sd_heading mt-2 text-3xl">{String(sd_relatedReminders.length).padStart(2, '0')}</p>
          </SdCardContent>
        </SdCard>
      </section>

      <SdCard>
        <SdCardHeader>
          <SdCardTitle>Проекты клиента</SdCardTitle>
          <SdCardDescription>Открывай проект для детальной работы.</SdCardDescription>
        </SdCardHeader>
        <SdCardContent className="space-y-3">
          {sd_projects.length === 0 ? (
            <SdEmptyState title="У клиента нет проектов" description="Создай проект и привяжи его к этому клиенту." />
          ) : (
            sd_projects.map((sd_project) => (
              <div key={sd_project.id} className="rounded-[14px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)] p-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium">{sd_project.title}</p>
                    <p className="text-sm text-[var(--sd-text-secondary)]">
                      {sd_project.status} • {sd_project.deadline || 'Без срока'} • {sd_project.budget}
                    </p>
                  </div>
                  <SdButton size="sm" variant="ghost" onClick={() => sd_onOpenProject(sd_project.id)}>
                    <ExternalLink className="h-4 w-4" />
                    Открыть проект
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


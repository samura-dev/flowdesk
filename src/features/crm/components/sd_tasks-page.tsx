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

export function SdTasksPage({
  sd_mode,
  sd_setMode,
  sd_tasks,
  sd_projectNameById,
  sd_sortEnabled,
  sd_onCreate,
  sd_onEdit,
  sd_onDelete,
  sd_onToggleStatus,
  sd_onReorder,
}: sd_TasksPageProps) {
  const { sd_draggingId, sd_getItemProps } = useSdHoldSort({
    sd_ids: sd_tasks.map((sd_item) => sd_item.id),
    sd_onMove: sd_onReorder,
    sd_enabled: sd_sortEnabled,
    sd_delayMs: 0,
  });

  return (
    <SdCard>
      <SdCardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
        <div>
          <SdCardTitle>Список задач</SdCardTitle>
          <SdCardDescription>Карточки и таблица.</SdCardDescription>
        </div>
        <div className="flex items-center gap-2">
          <SdViewToggle sd_mode={sd_mode} sd_setMode={sd_setMode} />
          <SdButton variant="primary" onClick={sd_onCreate}>
            <Plus className="h-4 w-4" />
            Новая задача
          </SdButton>
        </div>
      </SdCardHeader>
      <SdCardContent>        {sd_tasks.length === 0 ? (
          <SdEmptyState
            title="Нет задач"
            description="Добавь задачу и привяжи ее к проекту."
            actionText="Создать задачу"
            onAction={sd_onCreate}
          />
        ) : sd_mode === 'table' ? (
          <SdTable>
            <SdTableHeader>
              <SdTableRow>
                <SdTableHead>Задача</SdTableHead>
                <SdTableHead>Проект</SdTableHead>
                <SdTableHead>Статус</SdTableHead>
                <SdTableHead>Приоритет</SdTableHead>
                <SdTableHead>Срок</SdTableHead>
                <SdTableHead className="text-right">Действия</SdTableHead>
              </SdTableRow>
            </SdTableHeader>
            <motion.tbody layout>
              <LayoutGroup id="sd-tasks-table">
                {sd_tasks.map((sd_task) => {
                  const sd_isDragging = sd_draggingId === sd_task.id;
                  return (
                    <motion.tr
                      key={sd_task.id}
                      layout
                      transition={sd_sortSpring}
                      {...sd_getItemProps(sd_task.id)}
                      className={sd_cn(sd_tableRowClassName, sd_getSortMotionClassName(sd_isDragging, sd_sortEnabled))}
                      style={{
                        transformOrigin: 'center center',
                        boxShadow: sd_isDragging ? 'var(--sd-shadow-card-hover)' : undefined,
                      }}
                    >
                      <SdTableCell>{sd_task.title}</SdTableCell>
                      <SdTableCell>{sd_projectNameById(sd_task.projectId)}</SdTableCell>
                      <SdTableCell>
                        <SdBadge variant={sd_taskStatusBadge(sd_task.status)}>{sd_task.status}</SdBadge>
                      </SdTableCell>
                      <SdTableCell>
                        <SdBadge variant={sd_taskBadge(sd_task.priority)}>{sd_priorityLabel[sd_task.priority]}</SdBadge>
                      </SdTableCell>
                      <SdTableCell>{sd_task.due || 'Без срока'}</SdTableCell>
                      <SdTableCell className="text-right">
                        <div className="inline-flex gap-2">
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onEdit(sd_task.id)}>
                            <Pencil className="h-4 w-4" />
                          </SdButton>
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onDelete(sd_task.id)}>
                            <Trash2 className="h-4 w-4" />
                          </SdButton>
                        </div>
                      </SdTableCell>
                    </motion.tr>
                  );
                })}
              </LayoutGroup>
            </motion.tbody>
          </SdTable>
        ) : (
          <LayoutGroup id="sd-tasks-cards">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:auto-rows-fr">
              {sd_tasks.map((sd_task) => {
                const sd_isDragging = sd_draggingId === sd_task.id;
                return (
                  <motion.div
                    key={sd_task.id}
                    layout
                    transition={sd_sortSpring}
                    {...sd_getItemProps(sd_task.id)}
                    className={sd_getSortMotionClassName(sd_isDragging, sd_sortEnabled)}
                    animate={sd_isDragging ? { scale: 1.02, y: -2 } : { scale: 1, y: 0 }}
                  >
                    <SdCard className="flex h-full min-h-[176px] flex-col transition-all hover:border-[var(--sd-border-strong)]">
                      <SdCardContent className="flex flex-1 flex-col gap-4 pt-5">
                        <div className="flex items-start gap-3">
                          <SdCheckbox
                            checked={sd_task.status === 'Готово'}
                            onCheckedChange={(sd_checked) => sd_onToggleStatus(sd_task.id, Boolean(sd_checked))}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="font-medium text-[var(--sd-text-primary)]">{sd_task.title}</div>
                            <div className="mt-1 text-sm text-[var(--sd-text-secondary)]">
                              {sd_projectNameById(sd_task.projectId)} • {sd_task.due || 'без срока'}
                            </div>
                          </div>
                        </div>
                        <div className="mt-auto flex items-center gap-2 pt-1">
                          <SdBadge variant={sd_taskBadge(sd_task.priority)}>{sd_priorityLabel[sd_task.priority]}</SdBadge>
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onEdit(sd_task.id)}>
                            <Pencil className="h-4 w-4" />
                          </SdButton>
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onDelete(sd_task.id)}>
                            <Trash2 className="h-4 w-4" />
                          </SdButton>
                        </div>
                      </SdCardContent>
                    </SdCard>
                  </motion.div>
                );
              })}
            </div>
          </LayoutGroup>
        )}
      </SdCardContent>
    </SdCard>
  );
}


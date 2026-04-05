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

export function SdRemindersPage({
  sd_mode,
  sd_setMode,
  sd_reminders,
  sd_targetName,
  sd_sortEnabled,
  sd_onCreate,
  sd_onEdit,
  sd_onDelete,
  sd_onReorder,
}: sd_RemindersPageProps) {
  const { sd_draggingId, sd_getItemProps } = useSdHoldSort({
    sd_ids: sd_reminders.map((sd_item) => sd_item.id),
    sd_onMove: sd_onReorder,
    sd_enabled: sd_sortEnabled,
    sd_delayMs: 0,
  });

  return (
    <SdCard>
      <SdCardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
        <div>
          <SdCardTitle>Напоминания</SdCardTitle>
          <SdCardDescription>Карточки и таблица.</SdCardDescription>
        </div>
        <div className="flex items-center gap-2">
          <SdViewToggle sd_mode={sd_mode} sd_setMode={sd_setMode} />
          <SdButton variant="primary" onClick={sd_onCreate}>
            <Plus className="h-4 w-4" />
            Новое напоминание
          </SdButton>
        </div>
      </SdCardHeader>
      <SdCardContent>        {sd_reminders.length === 0 ? (
          <SdEmptyState
            title="Нет напоминаний"
            description="Создай напоминание по задаче или проекту."
            actionText="Создать напоминание"
            onAction={sd_onCreate}
          />
        ) : sd_mode === 'table' ? (
          <SdTable>
            <SdTableHeader>
              <SdTableRow>
                <SdTableHead>Текст</SdTableHead>
                <SdTableHead>Привязка</SdTableHead>
                <SdTableHead>Дата/время</SdTableHead>
                <SdTableHead className="text-right">Действия</SdTableHead>
              </SdTableRow>
            </SdTableHeader>
            <motion.tbody layout>
              <LayoutGroup id="sd-reminders-table">
                {sd_reminders.map((sd_reminder) => {
                  const sd_isDragging = sd_draggingId === sd_reminder.id;
                  return (
                    <motion.tr
                      key={sd_reminder.id}
                      layout
                      transition={sd_sortSpring}
                      {...sd_getItemProps(sd_reminder.id)}
                      className={sd_cn(sd_tableRowClassName, sd_getSortMotionClassName(sd_isDragging, sd_sortEnabled))}
                      style={{
                        transformOrigin: 'center center',
                        boxShadow: sd_isDragging ? 'var(--sd-shadow-card-hover)' : undefined,
                      }}
                    >
                      <SdTableCell>{sd_reminder.text}</SdTableCell>
                      <SdTableCell>{sd_targetName(sd_reminder)}</SdTableCell>
                      <SdTableCell>{sd_reminder.dateTime}</SdTableCell>
                      <SdTableCell className="text-right">
                        <div className="inline-flex gap-2">
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onEdit(sd_reminder.id)}>
                            <Pencil className="h-4 w-4" />
                          </SdButton>
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onDelete(sd_reminder.id)}>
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
          <LayoutGroup id="sd-reminders-cards">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:auto-rows-fr">
              {sd_reminders.map((sd_reminder) => {
                const sd_isDragging = sd_draggingId === sd_reminder.id;
                return (
                  <motion.div
                    key={sd_reminder.id}
                    layout
                    transition={sd_sortSpring}
                    {...sd_getItemProps(sd_reminder.id)}
                    className={sd_getSortMotionClassName(sd_isDragging, sd_sortEnabled)}
                    animate={sd_isDragging ? { scale: 1.02, y: -2 } : { scale: 1, y: 0 }}
                  >
                    <SdCard className="flex h-full min-h-[176px] flex-col transition-all hover:border-[var(--sd-border-strong)]">
                      <SdCardContent className="flex flex-1 flex-col gap-4 pt-5">
                        <div>
                          <div className="font-medium text-[var(--sd-text-primary)]">{sd_reminder.text}</div>
                          <div className="mt-1 text-sm text-[var(--sd-text-secondary)]">{sd_targetName(sd_reminder)}</div>
                        </div>
                        <div className="mt-auto flex items-center gap-2 pt-1">
                          <SdBadge variant="accent">{sd_reminder.dateTime}</SdBadge>
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onEdit(sd_reminder.id)}>
                            <Pencil className="h-4 w-4" />
                          </SdButton>
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onDelete(sd_reminder.id)}>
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


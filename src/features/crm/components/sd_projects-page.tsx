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

export function SdProjectsPage({
  sd_mode,
  sd_setMode,
  sd_projects,
  sd_clientNameById,
  sd_sortEnabled,
  sd_onCreate,
  sd_onOpen,
  sd_onEdit,
  sd_onDelete,
  sd_onReorder,
}: sd_ProjectsPageProps) {
  const { sd_draggingId, sd_getItemProps } = useSdHoldSort({
    sd_ids: sd_projects.map((sd_item) => sd_item.id),
    sd_onMove: sd_onReorder,
    sd_enabled: sd_sortEnabled,
    sd_delayMs: 0,
  });

  return (
    <SdCard>
      <SdCardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
        <div>
          <SdCardTitle>Список проектов</SdCardTitle>
          <SdCardDescription>Карточки и таблица переключаются иконками.</SdCardDescription>
        </div>
        <div className="flex items-center gap-2">
          <SdViewToggle sd_mode={sd_mode} sd_setMode={sd_setMode} />
          <SdButton variant="primary" onClick={sd_onCreate}>
            <Plus className="h-4 w-4" />
            Новый проект
          </SdButton>
        </div>
      </SdCardHeader>
      <SdCardContent>        {sd_projects.length === 0 ? (
          <SdEmptyState
            title="Нет проектов"
            description="Создай первый проект и начни вести этапы работы прямо здесь."
            actionText="Создать проект"
            onAction={sd_onCreate}
          />
        ) : sd_mode === 'table' ? (
          <SdTable>
            <SdTableHeader>
              <SdTableRow>
                <SdTableHead>Проект</SdTableHead>
                <SdTableHead>Клиент</SdTableHead>
                <SdTableHead>Статус</SdTableHead>
                <SdTableHead>Дедлайн</SdTableHead>
                <SdTableHead>Бюджет</SdTableHead>
                <SdTableHead className="text-right">Действия</SdTableHead>
              </SdTableRow>
            </SdTableHeader>
            <motion.tbody layout>
              <LayoutGroup id="sd-projects-table">
                {sd_projects.map((sd_project) => {
                  const sd_isDragging = sd_draggingId === sd_project.id;
                  return (
                    <motion.tr
                      key={sd_project.id}
                      layout
                      transition={sd_sortSpring}
                      {...sd_getItemProps(sd_project.id)}
                      className={sd_cn(sd_tableRowClassName, sd_getSortMotionClassName(sd_isDragging, sd_sortEnabled))}
                      style={{
                        transformOrigin: 'center center',
                        boxShadow: sd_isDragging ? 'var(--sd-shadow-card-hover)' : undefined,
                      }}
                    >
                      <SdTableCell>{sd_project.title}</SdTableCell>
                      <SdTableCell>{sd_clientNameById(sd_project.clientId)}</SdTableCell>
                      <SdTableCell>
                        <SdBadge variant={sd_projectBadge(sd_project.status)}>{sd_project.status}</SdBadge>
                      </SdTableCell>
                      <SdTableCell>{sd_project.deadline || 'Без срока'}</SdTableCell>
                      <SdTableCell>{sd_project.budget}</SdTableCell>
                      <SdTableCell className="text-right">
                        <div className="inline-flex gap-2">
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onOpen(sd_project.id)} title="Открыть проект">
                            <ExternalLink className="h-4 w-4" />
                          </SdButton>
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onEdit(sd_project.id)}>
                            <Pencil className="h-4 w-4" />
                          </SdButton>
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onDelete(sd_project.id)}>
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
          <LayoutGroup id="sd-projects-cards">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:auto-rows-fr">
              {sd_projects.map((sd_project) => {
                const sd_isDragging = sd_draggingId === sd_project.id;
                return (
                  <motion.div
                    key={sd_project.id}
                    layout
                    transition={sd_sortSpring}
                    {...sd_getItemProps(sd_project.id)}
                    className={sd_getSortMotionClassName(sd_isDragging, sd_sortEnabled)}
                    animate={sd_isDragging ? { scale: 1.02, y: -2 } : { scale: 1, y: 0 }}
                  >
                    <SdCard className="flex h-full min-h-[220px] flex-col transition-all hover:border-[var(--sd-border-strong)]">
                      <SdCardContent className="flex flex-1 flex-col gap-4 pt-5">
                        <div>
                          <div className="sd_heading text-xl font-medium">{sd_project.title}</div>
                          <p className="mt-1 text-sm text-[var(--sd-text-secondary)]">{sd_project.description}</p>
                        </div>
                        <div className="space-y-1 text-sm text-[var(--sd-text-secondary)]">
                          <p>Клиент: {sd_clientNameById(sd_project.clientId)}</p>
                          <p>Срок: {sd_project.deadline || 'Без срока'}</p>
                          <p>Бюджет: {sd_project.budget}</p>
                        </div>
                        <div className="mt-auto flex items-center gap-2 pt-1">
                          <SdBadge variant={sd_projectBadge(sd_project.status)}>{sd_project.status}</SdBadge>
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onOpen(sd_project.id)} title="Открыть проект">
                            <ExternalLink className="h-4 w-4" />
                          </SdButton>
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onEdit(sd_project.id)}>
                            <Pencil className="h-4 w-4" />
                          </SdButton>
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onDelete(sd_project.id)}>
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


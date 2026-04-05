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

export function SdClientsPage({
  sd_mode,
  sd_setMode,
  sd_clients,
  sd_projects,
  sd_sortEnabled,
  sd_onCreate,
  sd_onOpen,
  sd_onEdit,
  sd_onDelete,
  sd_onReorder,
}: sd_ClientsPageProps) {
  const { sd_draggingId, sd_getItemProps } = useSdHoldSort({
    sd_ids: sd_clients.map((sd_item) => sd_item.id),
    sd_onMove: sd_onReorder,
    sd_enabled: sd_sortEnabled,
    sd_delayMs: 0,
  });

  return (
    <SdCard>
      <SdCardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
        <div>
          <SdCardTitle>База клиентов</SdCardTitle>
          <SdCardDescription>Карточки и таблица.</SdCardDescription>
        </div>
        <div className="flex items-center gap-2">
          <SdViewToggle sd_mode={sd_mode} sd_setMode={sd_setMode} />
          <SdButton variant="primary" onClick={sd_onCreate}>
            <Plus className="h-4 w-4" />
            Новый клиент
          </SdButton>
        </div>
      </SdCardHeader>
      <SdCardContent>        {sd_clients.length === 0 ? (
          <SdEmptyState
            title="Нет клиентов"
            description="Добавь первого клиента."
            actionText="Создать клиента"
            onAction={sd_onCreate}
          />
        ) : sd_mode === 'table' ? (
          <SdTable>
            <SdTableHeader>
              <SdTableRow>
                <SdTableHead>Клиент</SdTableHead>
                <SdTableHead>Контакт</SdTableHead>
                <SdTableHead>Проектов</SdTableHead>
                <SdTableHead className="text-right">Действия</SdTableHead>
              </SdTableRow>
            </SdTableHeader>
            <motion.tbody layout>
              <LayoutGroup id="sd-clients-table">
                {sd_clients.map((sd_client) => {
                  const sd_isDragging = sd_draggingId === sd_client.id;
                  return (
                    <motion.tr
                      key={sd_client.id}
                      layout
                      transition={sd_sortSpring}
                      {...sd_getItemProps(sd_client.id)}
                      className={sd_cn(sd_tableRowClassName, sd_getSortMotionClassName(sd_isDragging, sd_sortEnabled))}
                      style={{
                        transformOrigin: 'center center',
                        boxShadow: sd_isDragging ? 'var(--sd-shadow-card-hover)' : undefined,
                      }}
                    >
                      <SdTableCell>{sd_client.name}</SdTableCell>
                      <SdTableCell>{sd_client.contact}</SdTableCell>
                      <SdTableCell>{sd_projects.filter((sd_project) => sd_project.clientId === sd_client.id).length}</SdTableCell>
                      <SdTableCell className="text-right">
                        <div className="inline-flex gap-2">
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onOpen(sd_client.id)} title="Открыть клиента">
                            <ExternalLink className="h-4 w-4" />
                          </SdButton>
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onEdit(sd_client.id)}>
                            <Pencil className="h-4 w-4" />
                          </SdButton>
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onDelete(sd_client.id)}>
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
          <LayoutGroup id="sd-clients-cards">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:auto-rows-fr">
              {sd_clients.map((sd_client) => {
                const sd_isDragging = sd_draggingId === sd_client.id;
                return (
                  <motion.div
                    key={sd_client.id}
                    layout
                    transition={sd_sortSpring}
                    {...sd_getItemProps(sd_client.id)}
                    className={sd_cn('h-full', sd_getSortMotionClassName(sd_isDragging, sd_sortEnabled))}
                    animate={sd_isDragging ? { scale: 1.02, y: -2 } : { scale: 1, y: 0 }}
                  >
                    <SdCard className="flex h-full min-h-[176px] flex-col">
                      <SdCardHeader>
                        <SdCardTitle>{sd_client.name}</SdCardTitle>
                        <SdCardDescription>{sd_client.contact}</SdCardDescription>
                      </SdCardHeader>
                      <SdCardContent className="flex flex-1 flex-col justify-between gap-4">
                        <p className="text-sm text-[var(--sd-text-secondary)]">{sd_client.notes}</p>
                        <div className="flex gap-2">
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onOpen(sd_client.id)} title="Открыть клиента">
                            <ExternalLink className="h-4 w-4" />
                          </SdButton>
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onEdit(sd_client.id)}>
                            <Pencil className="h-4 w-4" />
                          </SdButton>
                          <SdButton size="icon" variant="ghost" onClick={() => sd_onDelete(sd_client.id)}>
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


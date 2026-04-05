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

type sd_StatItem = {
  label: string;
  value: string;
  note: string;
  icon: LucideIcon;
};

type sd_DashboardPageProps = {
  sd_stats: sd_StatItem[];
  sd_activeProjects: sd_Project[];
  sd_tasks: sd_Task[];
  sd_clientNameById: (sd_id: string) => string;
  sd_projectNameById: (sd_id: string) => string;
  sd_onToggleTaskStatus: (sd_id: string, sd_done: boolean) => void;
  sd_onDoneProject: (sd_id: string) => void;
  sd_onEditProject: (sd_id: string) => void;
  sd_onDeleteProject: (sd_id: string) => void;
  sd_onRestoreProjects: () => void;
};

type sd_SwipeRowProps = {
  sd_project: sd_Project;
  sd_clientName: string;
  sd_onDoneProject: (sd_id: string) => void;
  sd_onEditProject: (sd_id: string) => void;
  sd_onDeleteProject: (sd_id: string) => void;
};

function SdSwipeProjectRow({
  sd_project,
  sd_clientName,
  sd_onDoneProject,
  sd_onEditProject,
  sd_onDeleteProject,
}: sd_SwipeRowProps) {
  const [sd_isOpen, setSdIsOpen] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-[16px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)]"
    >
      <div className="absolute inset-y-0 right-0 z-0 flex w-[176px] items-center justify-center gap-2 pr-3">
        <SdButton size="icon" variant="secondary" onClick={() => sd_onDoneProject(sd_project.id)}>
          <Check className="h-4 w-4" />
        </SdButton>
        <SdButton size="icon" variant="secondary" onClick={() => sd_onEditProject(sd_project.id)}>
          <Pencil className="h-4 w-4" />
        </SdButton>
        <SdButton size="icon" variant="danger" onClick={() => sd_onDeleteProject(sd_project.id)}>
          <Trash2 className="h-4 w-4" />
        </SdButton>
      </div>

      <motion.div
        drag="x"
        dragConstraints={{ left: -176, right: 0 }}
        dragElastic={0.08}
        animate={{ x: sd_isOpen ? -176 : 0 }}
        transition={{ type: 'spring', stiffness: 380, damping: 34 }}
        onDragEnd={(_, sd_info) => {
          if (sd_info.offset.x < -56) setSdIsOpen(true);
          if (sd_info.offset.x > 22) setSdIsOpen(false);
        }}
        onTap={() => {
          if (sd_isOpen) setSdIsOpen(false);
        }}
        className="relative z-10 rounded-[16px] border-r border-[var(--sd-border-soft)] bg-[color:var(--sd-bg-solid-card)]"
      >
        <div className="flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="sd_heading text-xl font-medium">{sd_project.title}</div>
            <p className="mt-1 text-sm text-[var(--sd-text-secondary)]">
              {sd_clientName} • {sd_project.deadline || 'Без срока'} • {sd_project.budget || '0 ₽'}
            </p>
            {sd_project.description ? (
              <p className="mt-1 line-clamp-1 text-xs text-[var(--sd-text-tertiary)]">{sd_project.description}</p>
            ) : null}
          </div>
          <div className="flex items-center gap-2">
            <SdBadge variant={sd_projectBadge(sd_project.status)}>{sd_project.status}</SdBadge>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function SdDashboardPage({
  sd_stats,
  sd_activeProjects,
  sd_tasks,
  sd_clientNameById,
  sd_projectNameById,
  sd_onToggleTaskStatus,
  sd_onDoneProject,
  sd_onEditProject,
  sd_onDeleteProject,
  sd_onRestoreProjects,
}: sd_DashboardPageProps) {
  return (
    <>
      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {sd_stats.map(({ label, value, note, icon: SdIcon }, sd_index) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 * sd_index, duration: 0.4 }}
          >
            <SdCard className="group h-full transition-all hover:border-[color:rgba(42,168,149,0.28)] hover:shadow-[var(--sd-shadow-card-hover)]">
              <SdCardContent className="flex h-full flex-col gap-5 pt-5">
                <div className="flex items-center justify-between">
                  <SdBadge variant="accent">{label}</SdBadge>
                  <div className="rounded-[12px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)] p-2.5 transition-all duration-200 group-hover:border-[color:rgba(42,168,149,0.4)] group-hover:bg-[color:rgba(42,168,149,0.12)]">
                    <SdIcon className="h-5 w-5 text-[var(--sd-accent-primary)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-[1.06]" />
                  </div>
                </div>
                <div>
                  <div className="sd_heading text-4xl font-semibold">{value}</div>
                  <p className="mt-2 text-sm text-[var(--sd-text-secondary)]">{note}</p>
                </div>
              </SdCardContent>
            </SdCard>
          </motion.div>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <SdCard>
          <SdCardHeader>
            <SdCardTitle>Активные проекты</SdCardTitle>
            <SdCardDescription>Свайп влево открывает быстрые действия: готово, редактировать, удалить.</SdCardDescription>
          </SdCardHeader>
          <SdCardContent className="space-y-4">
            {sd_activeProjects.length === 0 ? (
              <SdEmptyState
                title="Активных проектов нет"
                description="Все проекты завершены."
                actionText="Вернуть демо-данные"
                onAction={sd_onRestoreProjects}
              />
            ) : (
              <AnimatePresence mode="popLayout">
                {sd_activeProjects.map((sd_project) => (
                  <SdSwipeProjectRow
                    key={sd_project.id}
                    sd_project={sd_project}
                    sd_clientName={sd_clientNameById(sd_project.clientId)}
                    sd_onDoneProject={sd_onDoneProject}
                    sd_onEditProject={sd_onEditProject}
                    sd_onDeleteProject={sd_onDeleteProject}
                  />
                ))}
              </AnimatePresence>
            )}
          </SdCardContent>
        </SdCard>

        <SdCard>
          <SdCardHeader>
            <SdCardTitle>Задачи на сегодня</SdCardTitle>
            <SdCardDescription>Быстрый обзор по приоритетам.</SdCardDescription>
          </SdCardHeader>
          <SdCardContent className="space-y-4">
            {sd_tasks.slice(0, 3).map((sd_task) => (
              <div
                key={sd_task.id}
                className="flex items-start gap-4 rounded-[16px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)] p-4"
              >
                <SdCheckbox
                  checked={sd_task.status === 'Готово'}
                  onCheckedChange={(sd_checked) => sd_onToggleTaskStatus(sd_task.id, Boolean(sd_checked))}
                />
                <div className="flex-1">
                  <div className="font-medium text-[var(--sd-text-primary)]">{sd_task.title}</div>
                  <div className="mt-1 text-sm text-[var(--sd-text-secondary)]">
                    {sd_projectNameById(sd_task.projectId)} • {sd_task.due}
                  </div>
                </div>
                <SdBadge variant={sd_taskBadge(sd_task.priority)}>{({ high: 'Высокий', medium: 'Средний', low: 'Низкий' }[sd_task.priority])}</SdBadge>
              </div>
            ))}
          </SdCardContent>
        </SdCard>
      </section>
    </>
  );
}

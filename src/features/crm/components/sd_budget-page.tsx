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

export function SdBudgetPage({ sd_projects, sd_clientNameById, sd_onEditProject }: sd_BudgetPageProps) {
  const [sd_period, setSdPeriod] = useState<sd_Period>('1m');
  const sd_now = useMemo(() => new Date(), []);

  const sd_totals = sd_projects.reduce(
    (sd_acc, sd_project) => {
      sd_project.stages.forEach((sd_stage) => {
        sd_acc.total += sd_stage.amount;
        if (sd_stage.status === 'получено') sd_acc.received += sd_stage.amount;
        if (sd_stage.status === 'в работе') sd_acc.inProgress += sd_stage.amount;
        if (sd_stage.status === 'ожидает оплаты') sd_acc.awaiting += sd_stage.amount;
        if (sd_stage.status === 'просрочено') sd_acc.risk += sd_stage.amount;
      });
      return sd_acc;
    },
    { total: 0, received: 0, inProgress: 0, awaiting: 0, risk: 0 },
  );

  const sd_chart = useMemo(() => {
    const sd_buckets = sd_makeBuckets(sd_period, sd_now);
    sd_projects.forEach((sd_project) => {
      sd_project.stages.forEach((sd_stage) => {
        const sd_date = sd_parseRuDate(sd_stage.due, sd_now);
        if (!sd_date) return;
        const sd_bucketIndex = sd_getBucketIndex(sd_period, sd_date, sd_now);
        if (sd_bucketIndex === null) return;
        sd_buckets[sd_bucketIndex].value += sd_stage.amount;
      });
    });
    return sd_buckets;
  }, [sd_now, sd_period, sd_projects]);

  const sd_prevTotal = useMemo(() => {
    const sd_prevAnchor = sd_prevPeriodAnchor(sd_period, sd_now);
    let sd_total = 0;
    sd_projects.forEach((sd_project) => {
      sd_project.stages.forEach((sd_stage) => {
        const sd_date = sd_parseRuDate(sd_stage.due, sd_now);
        if (!sd_date) return;
        const sd_bucketIndex = sd_getBucketIndex(sd_period, sd_date, sd_prevAnchor);
        if (sd_bucketIndex === null) return;
        sd_total += sd_stage.amount;
      });
    });
    return sd_total;
  }, [sd_now, sd_period, sd_projects]);

  const sd_hasChartData = sd_chart.some((sd_point) => sd_point.value > 0);
  const sd_max = Math.max(...sd_chart.map((sd_point) => sd_point.value), 1);
  const sd_chartTotal = sd_chart.reduce((sd_sum, sd_point) => sd_sum + sd_point.value, 0);
  const sd_growthPct = sd_prevTotal > 0 ? ((sd_chartTotal - sd_prevTotal) / sd_prevTotal) * 100 : 0;

  const sd_stageCount = sd_projects.reduce((sd_sum, sd_project) => sd_sum + sd_project.stages.length, 0);
  const sd_avgStageCheck = sd_stageCount > 0 ? sd_totals.total / sd_stageCount : 0;
  const sd_overdueShare = sd_totals.total > 0 ? (sd_totals.risk / sd_totals.total) * 100 : 0;
  const sd_paidShare = sd_totals.total > 0 ? (sd_totals.received / sd_totals.total) * 100 : 0;

  const sd_chartPoints = sd_chart
    .map((sd_point, sd_index) => {
      const sd_x = (sd_index / Math.max(sd_chart.length - 1, 1)) * 100;
      const sd_y = 100 - (sd_point.value / sd_max) * 100;
      return `${sd_x},${sd_y}`;
    })
    .join(' ');

  return (
    <div className="space-y-5">
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SdCard>
          <SdCardContent className="pt-5">
            <p className="text-sm text-[var(--sd-text-secondary)]">Получено</p>
            <p className="sd_heading mt-2 text-3xl">{sd_formatMoney(sd_totals.received)} ₽</p>
          </SdCardContent>
        </SdCard>
        <SdCard>
          <SdCardContent className="pt-5">
            <p className="text-sm text-[var(--sd-text-secondary)]">В работе</p>
            <p className="sd_heading mt-2 text-3xl">{sd_formatMoney(sd_totals.inProgress)} ₽</p>
          </SdCardContent>
        </SdCard>
        <SdCard>
          <SdCardContent className="pt-5">
            <p className="text-sm text-[var(--sd-text-secondary)]">Ожидает оплаты</p>
            <p className="sd_heading mt-2 text-3xl">{sd_formatMoney(sd_totals.awaiting)} ₽</p>
          </SdCardContent>
        </SdCard>
        <SdCard>
          <SdCardContent className="pt-5">
            <p className="text-sm text-[var(--sd-text-secondary)]">Риск / просрочка</p>
            <p className="sd_heading mt-2 text-3xl">{sd_formatMoney(sd_totals.risk)} ₽</p>
          </SdCardContent>
        </SdCard>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <SdCard>
          <SdCardContent className="pt-5">
            <p className="text-sm text-[var(--sd-text-secondary)]">Изменение к прошлому периоду</p>
            <p className="sd_heading mt-2 text-2xl">
              {sd_growthPct >= 0 ? '+' : ''}
              {sd_growthPct.toFixed(1)}%
            </p>
          </SdCardContent>
        </SdCard>
        <SdCard>
          <SdCardContent className="pt-5">
            <p className="text-sm text-[var(--sd-text-secondary)]">Средний чек этапа</p>
            <p className="sd_heading mt-2 text-2xl">{sd_formatMoney(Math.round(sd_avgStageCheck))} ₽</p>
          </SdCardContent>
        </SdCard>
        <SdCard>
          <SdCardContent className="pt-5">
            <p className="text-sm text-[var(--sd-text-secondary)]">Доля просрочки / оплаты</p>
            <p className="sd_heading mt-2 text-2xl">
              {sd_overdueShare.toFixed(1)}% / {sd_paidShare.toFixed(1)}%
            </p>
          </SdCardContent>
        </SdCard>
      </section>

      <SdCard>
        <SdCardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <SdCardTitle>Аналитика выручки</SdCardTitle>
            <SdCardDescription>Динамика по реальным этапам проекта за выбранный период.</SdCardDescription>
          </div>
          <SdTabs value={sd_period} onValueChange={(sd_value) => setSdPeriod(sd_value as sd_Period)}>
            <SdTabsList>
              <SdTabsTrigger value="7d">Неделя</SdTabsTrigger>
              <SdTabsTrigger value="1m">Месяц</SdTabsTrigger>
              <SdTabsTrigger value="6m">6 месяцев</SdTabsTrigger>
              <SdTabsTrigger value="1y">Год</SdTabsTrigger>
            </SdTabsList>
          </SdTabs>
        </SdCardHeader>
        <SdCardContent>
          {!sd_hasChartData ? (
            <SdEmptyState
              title="Нет данных для графика"
              description="Когда у этапов появятся даты и суммы, здесь отобразится динамика выручки."
            />
          ) : (
            <div className="relative h-[280px]">
              <div className="pointer-events-none absolute inset-0 rounded-[16px] bg-[linear-gradient(180deg,rgba(82,216,196,0.12)_0%,rgba(82,216,196,0)_65%)]" />
              <svg className="pointer-events-none absolute inset-0 h-[220px] w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <polyline
                  points={`0,100 ${sd_chartPoints} 100,100`}
                  fill="rgba(82,216,196,0.14)"
                  stroke="none"
                />
                <polyline
                  points={sd_chartPoints}
                  fill="none"
                  stroke="rgba(82,216,196,0.95)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div
                className="grid h-[220px] items-end gap-3"
                style={{ gridTemplateColumns: `repeat(${sd_chart.length}, minmax(0, 1fr))` }}
              >
                {sd_chart.map((sd_point) => (
                  <div key={sd_point.label} className="group flex h-full flex-col justify-end gap-2">
                    <div
                      className="relative rounded-t-[10px] bg-[color:rgba(42,168,149,0.5)] transition-all duration-200 group-hover:bg-[color:rgba(42,168,149,0.75)]"
                      style={{ height: `${Math.max((sd_point.value / sd_max) * 100, 8)}%` }}
                      title={`${sd_point.label}: ${sd_formatMoney(sd_point.value)} ₽`}
                    >
                      <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--sd-border-soft)] bg-[var(--sd-bg-elevated)] px-2 py-0.5 text-[10px] text-[var(--sd-text-secondary)] opacity-0 transition-opacity group-hover:opacity-100">
                        {sd_formatMoney(sd_point.value)} ₽
                      </span>
                    </div>
                    <span className="text-center text-xs text-[var(--sd-text-tertiary)]">{sd_point.label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-[var(--sd-text-secondary)]">
                <span>Всего за период: {sd_formatMoney(sd_chartTotal)} ₽</span>
                <span>Предыдущий период: {sd_formatMoney(sd_prevTotal)} ₽</span>
              </div>
            </div>
          )}
        </SdCardContent>
      </SdCard>

      <SdCard>
        <SdCardHeader>
          <SdCardTitle>Проекты и этапы</SdCardTitle>
          <SdCardDescription>
            Общий бюджет по всем проектам: {sd_formatMoney(sd_totals.total)} ₽.
          </SdCardDescription>
        </SdCardHeader>
        <SdCardContent className="space-y-4">
          {sd_projects.map((sd_project) => (
            <SdCard key={sd_project.id} className="border-[var(--sd-border-soft)]">
              <SdCardContent className="space-y-4 pt-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="sd_heading text-xl">{sd_project.title}</p>
                    <p className="text-sm text-[var(--sd-text-secondary)]">{sd_clientNameById(sd_project.clientId)} • {sd_project.budget}</p>
                  </div>
                  <SdButton size="sm" variant="secondary" onClick={() => sd_onEditProject(sd_project.id)}>
                    <Pencil className="h-4 w-4" />
                    Редактировать этапы
                  </SdButton>
                </div>

                <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                  {sd_project.stages.map((sd_stage) => (
                    <div key={sd_stage.id} className="rounded-[14px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)] p-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-medium">{sd_stage.title}</p>
                        <SdBadge variant={sd_stageBadge(sd_stage.status)}>{sd_stage.status}</SdBadge>
                      </div>
                      <p className="mt-2 text-sm text-[var(--sd-text-secondary)]">Сумма: {sd_formatMoney(sd_stage.amount)} ₽</p>
                      <p className="text-sm text-[var(--sd-text-secondary)]">Срок: {sd_stage.due || 'Без срока'}</p>
                    </div>
                  ))}
                </div>
              </SdCardContent>
            </SdCard>
          ))}
        </SdCardContent>
      </SdCard>
    </div>
  );
}






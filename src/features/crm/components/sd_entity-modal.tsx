import { Plus, Trash2 } from 'lucide-react';
import { SdButton } from '@/components/ui/sd_button';
import {
  SdDialog,
  SdDialogContent,
  SdDialogDescription,
  SdDialogFooter,
  SdDialogHeader,
  SdDialogTitle,
} from '@/components/ui/sd_dialog';
import { SdFieldLabel } from '@/components/ui/sd_field-label';
import { SdInput } from '@/components/ui/sd_input';
import {
  SdSelect,
  SdSelectContent,
  SdSelectItem,
  SdSelectTrigger,
  SdSelectValue,
} from '@/components/ui/sd_select';
import { SdTextarea } from '@/components/ui/sd_textarea';
import { sd_entityLabel, sd_formatMoney, sd_makeId } from '@/features/crm/sd_utils';
import type { sd_Client, sd_ModalState, sd_Project, sd_Reminder, sd_Task } from '@/features/crm/sd_types';

type sd_EntityModalProps = {
  sd_modal: sd_ModalState | null;
  sd_projectDraft: sd_Project;
  sd_clientDraft: sd_Client;
  sd_taskDraft: sd_Task;
  sd_reminderDraft: sd_Reminder;
  sd_clients: sd_Client[];
  sd_setProjectDraft: React.Dispatch<React.SetStateAction<sd_Project>>;
  sd_setClientDraft: React.Dispatch<React.SetStateAction<sd_Client>>;
  sd_setTaskDraft: React.Dispatch<React.SetStateAction<sd_Task>>;
  sd_setReminderDraft: React.Dispatch<React.SetStateAction<sd_Reminder>>;
  sd_closeModal: () => void;
  sd_saveModal: () => void;
  sd_deleteModal: () => void;
};

const sd_stageStatuses = ['получено', 'в работе', 'ожидает оплаты', 'просрочено'] as const;

export function SdEntityModal({
  sd_modal,
  sd_projectDraft,
  sd_clientDraft,
  sd_taskDraft,
  sd_reminderDraft,
  sd_clients,
  sd_setProjectDraft,
  sd_setClientDraft,
  sd_setTaskDraft,
  sd_setReminderDraft,
  sd_closeModal,
  sd_saveModal,
  sd_deleteModal,
}: sd_EntityModalProps) {
  const sd_modalTitle = () => {
    if (!sd_modal) return '';
    const sd_label = sd_entityLabel(sd_modal.entity);
    if (sd_modal.mode === 'create') return `Создать: ${sd_label}`;
    if (sd_modal.mode === 'edit') return `Редактировать: ${sd_label}`;
    return `Удалить: ${sd_label}`;
  };

  const sd_updateProjectBudget = (sd_value: string) => {
    const sd_digits = sd_value.replace(/[^\d]/g, '');
    const sd_amount = Number(sd_digits || '0');
    sd_setProjectDraft((sd_prev) => ({
      ...sd_prev,
      budgetTotal: sd_amount,
      budget: `${sd_formatMoney(sd_amount)} ₽`,
    }));
  };

  const sd_renderBody = () => {
    if (!sd_modal) return null;
    if (sd_modal.mode === 'delete') {
      return <SdDialogDescription>Подтверди удаление. Действие необратимо.</SdDialogDescription>;
    }
    if (sd_modal.entity === 'project') {
      return (
        <div className="space-y-3">
          <div>
            <SdFieldLabel htmlFor="sd_project_title">Название проекта</SdFieldLabel>
            <SdInput
              id="sd_project_title"
              value={sd_projectDraft.title}
              onChange={(sd_event) => sd_setProjectDraft((sd_prev) => ({ ...sd_prev, title: sd_event.target.value }))}
              placeholder="Например: Лендинг для Finloop"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <SdFieldLabel>Клиент</SdFieldLabel>
              <SdSelect
                value={sd_projectDraft.clientId}
                onValueChange={(sd_value) => sd_setProjectDraft((sd_prev) => ({ ...sd_prev, clientId: sd_value }))}
              >
                <SdSelectTrigger disabled={sd_clients.length === 0}>
                  <SdSelectValue placeholder="Выбери клиента" />
                </SdSelectTrigger>
                <SdSelectContent>
                  {sd_clients.length === 0 ? (
                    <SdSelectItem value="sd_no_clients" disabled>
                      Сначала создай клиента
                    </SdSelectItem>
                  ) : (
                    sd_clients.map((sd_client) => (
                      <SdSelectItem key={sd_client.id} value={sd_client.id}>
                        {sd_client.name}
                      </SdSelectItem>
                    ))
                  )}
                </SdSelectContent>
              </SdSelect>
              {sd_clients.length === 0 ? (
                <p className="mt-1 text-xs text-[var(--sd-text-secondary)]">Список пуст. Создай клиента в разделе «Клиенты».</p>
              ) : null}
            </div>
            <div>
              <SdFieldLabel>Статус</SdFieldLabel>
              <SdSelect
                value={sd_projectDraft.status}
                onValueChange={(sd_value) =>
                  sd_setProjectDraft((sd_prev) => ({ ...sd_prev, status: sd_value as sd_Project['status'] }))
                }
              >
                <SdSelectTrigger>
                  <SdSelectValue />
                </SdSelectTrigger>
                <SdSelectContent>
                  <SdSelectItem value="Новый">Новый</SdSelectItem>
                  <SdSelectItem value="В работе">В работе</SdSelectItem>
                  <SdSelectItem value="Пауза">Пауза</SdSelectItem>
                  <SdSelectItem value="Готово">Готово</SdSelectItem>
                </SdSelectContent>
              </SdSelect>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <SdFieldLabel htmlFor="sd_project_deadline">Дедлайн</SdFieldLabel>
              <SdInput
                id="sd_project_deadline"
                value={sd_projectDraft.deadline}
                onChange={(sd_event) => sd_setProjectDraft((sd_prev) => ({ ...sd_prev, deadline: sd_event.target.value }))}
                placeholder="12 апр"
              />
            </div>
            <div>
              <SdFieldLabel htmlFor="sd_project_budget">Бюджет (₽)</SdFieldLabel>
              <SdInput
                id="sd_project_budget"
                value={String(sd_projectDraft.budgetTotal || '')}
                onChange={(sd_event) => sd_updateProjectBudget(sd_event.target.value)}
                placeholder="120000"
              />
            </div>
          </div>

          <div>
            <SdFieldLabel htmlFor="sd_project_description">Описание</SdFieldLabel>
            <SdTextarea
              id="sd_project_description"
              value={sd_projectDraft.description}
              onChange={(sd_event) => sd_setProjectDraft((sd_prev) => ({ ...sd_prev, description: sd_event.target.value }))}
              placeholder="Коротко опиши цель проекта и договоренности"
            />
          </div>

          <div className="space-y-2 rounded-[14px] border border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)] p-3">
            <div className="flex items-center justify-between">
              <SdFieldLabel className="mb-0">Этапы проекта</SdFieldLabel>
              <SdButton
                type="button"
                size="sm"
                variant="secondary"
                onClick={() =>
                  sd_setProjectDraft((sd_prev) => ({
                    ...sd_prev,
                    stages: [
                      ...sd_prev.stages,
                      {
                        id: sd_makeId('s'),
                        title: '',
                        amount: 0,
                        status: 'в работе',
                        due: '',
                      },
                    ],
                  }))
                }
              >
                <Plus className="h-3.5 w-3.5" />
                Добавить этап
              </SdButton>
            </div>

            <div className="space-y-2">
              {sd_projectDraft.stages.map((sd_stage, sd_index) => (
                <div key={sd_stage.id} className="rounded-[12px] border border-[var(--sd-border-soft)] p-2">
                  <div className="grid gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,0.9fr)_minmax(0,1.1fr)_minmax(0,0.85fr)_44px]">
                    <SdInput
                      className="h-10 min-w-0"
                      value={sd_stage.title}
                      onChange={(sd_event) =>
                        sd_setProjectDraft((sd_prev) => ({
                          ...sd_prev,
                          stages: sd_prev.stages.map((sd_item, sd_itemIndex) =>
                            sd_itemIndex === sd_index ? { ...sd_item, title: sd_event.target.value } : sd_item,
                          ),
                        }))
                      }
                      placeholder="Название этапа"
                    />
                    <SdInput
                      className="h-10 min-w-0"
                      value={String(sd_stage.amount || '')}
                      onChange={(sd_event) =>
                        sd_setProjectDraft((sd_prev) => ({
                          ...sd_prev,
                          stages: sd_prev.stages.map((sd_item, sd_itemIndex) =>
                            sd_itemIndex === sd_index
                              ? { ...sd_item, amount: Number(sd_event.target.value.replace(/[^\d]/g, '') || '0') }
                              : sd_item,
                          ),
                        }))
                      }
                      placeholder="Сумма"
                    />
                    <SdSelect
                      value={sd_stage.status}
                      onValueChange={(sd_value) =>
                        sd_setProjectDraft((sd_prev) => ({
                          ...sd_prev,
                          stages: sd_prev.stages.map((sd_item, sd_itemIndex) =>
                            sd_itemIndex === sd_index ? { ...sd_item, status: sd_value as typeof sd_stage.status } : sd_item,
                          ),
                        }))
                      }
                    >
                      <SdSelectTrigger className="h-10 min-w-0">
                        <SdSelectValue />
                      </SdSelectTrigger>
                      <SdSelectContent>
                        {sd_stageStatuses.map((sd_status) => (
                          <SdSelectItem key={sd_status} value={sd_status}>
                            {sd_status}
                          </SdSelectItem>
                        ))}
                      </SdSelectContent>
                    </SdSelect>
                    <SdInput
                      className="h-10 min-w-0"
                      value={sd_stage.due}
                      onChange={(sd_event) =>
                        sd_setProjectDraft((sd_prev) => ({
                          ...sd_prev,
                          stages: sd_prev.stages.map((sd_item, sd_itemIndex) =>
                            sd_itemIndex === sd_index ? { ...sd_item, due: sd_event.target.value } : sd_item,
                          ),
                        }))
                      }
                      placeholder="Срок"
                    />
                    <SdButton
                      type="button"
                      size="icon"
                      variant="ghost"
                      className="h-10 w-11 shrink-0"
                      onClick={() =>
                        sd_setProjectDraft((sd_prev) => ({
                          ...sd_prev,
                          stages: sd_prev.stages.filter((_, sd_itemIndex) => sd_itemIndex !== sd_index),
                        }))
                      }
                    >
                      <Trash2 className="h-4 w-4" />
                    </SdButton>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (sd_modal.entity === 'client') {
      return (
        <div className="space-y-3">
          <div>
            <SdFieldLabel htmlFor="sd_client_name">Имя клиента</SdFieldLabel>
            <SdInput
              id="sd_client_name"
              value={sd_clientDraft.name}
              onChange={(sd_event) => sd_setClientDraft((sd_prev) => ({ ...sd_prev, name: sd_event.target.value }))}
              placeholder="Например: Lume"
            />
          </div>
          <div>
            <SdFieldLabel htmlFor="sd_client_contact">Контакт</SdFieldLabel>
            <SdInput
              id="sd_client_contact"
              value={sd_clientDraft.contact}
              onChange={(sd_event) => sd_setClientDraft((sd_prev) => ({ ...sd_prev, contact: sd_event.target.value }))}
              placeholder="@telegram / email / телефон"
            />
          </div>
          <div>
            <SdFieldLabel htmlFor="sd_client_notes">Заметки</SdFieldLabel>
            <SdTextarea
              id="sd_client_notes"
              value={sd_clientDraft.notes}
              onChange={(sd_event) => sd_setClientDraft((sd_prev) => ({ ...sd_prev, notes: sd_event.target.value }))}
              placeholder="Контекст по клиенту"
            />
          </div>
        </div>
      );
    }

    if (sd_modal.entity === 'task') {
      return (
        <div className="space-y-3">
          <div>
            <SdFieldLabel htmlFor="sd_task_title">Название задачи</SdFieldLabel>
            <SdInput
              id="sd_task_title"
              value={sd_taskDraft.title}
              onChange={(sd_event) => sd_setTaskDraft((sd_prev) => ({ ...sd_prev, title: sd_event.target.value }))}
              placeholder="Например: Подготовить moodboard"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <SdFieldLabel htmlFor="sd_task_due">Срок</SdFieldLabel>
              <SdInput
                id="sd_task_due"
                value={sd_taskDraft.due}
                onChange={(sd_event) => sd_setTaskDraft((sd_prev) => ({ ...sd_prev, due: sd_event.target.value }))}
                placeholder="сегодня / завтра"
              />
            </div>
            <div>
              <SdFieldLabel>Статус</SdFieldLabel>
              <SdSelect
                value={sd_taskDraft.status}
                onValueChange={(sd_value) => sd_setTaskDraft((sd_prev) => ({ ...sd_prev, status: sd_value as typeof sd_prev.status }))}
              >
                <SdSelectTrigger>
                  <SdSelectValue />
                </SdSelectTrigger>
                <SdSelectContent>
                  <SdSelectItem value="К выполнению">К выполнению</SdSelectItem>
                  <SdSelectItem value="В работе">В работе</SdSelectItem>
                  <SdSelectItem value="Готово">Готово</SdSelectItem>
                </SdSelectContent>
              </SdSelect>
            </div>
            <div>
              <SdFieldLabel>Приоритет</SdFieldLabel>
              <SdSelect
                value={sd_taskDraft.priority}
                onValueChange={(sd_value) => sd_setTaskDraft((sd_prev) => ({ ...sd_prev, priority: sd_value as typeof sd_prev.priority }))}
              >
                <SdSelectTrigger>
                  <SdSelectValue />
                </SdSelectTrigger>
                <SdSelectContent>
                  <SdSelectItem value="high">Высокий</SdSelectItem>
                  <SdSelectItem value="medium">Средний</SdSelectItem>
                  <SdSelectItem value="low">Низкий</SdSelectItem>
                </SdSelectContent>
              </SdSelect>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-3">
        <div>
          <SdFieldLabel htmlFor="sd_reminder_text">Текст напоминания</SdFieldLabel>
          <SdInput
            id="sd_reminder_text"
            value={sd_reminderDraft.text}
            onChange={(sd_event) => sd_setReminderDraft((sd_prev) => ({ ...sd_prev, text: sd_event.target.value }))}
            placeholder="Например: Отправить презентацию"
          />
        </div>
        <div>
          <SdFieldLabel htmlFor="sd_reminder_datetime">Дата и время</SdFieldLabel>
          <SdInput
            id="sd_reminder_datetime"
            value={sd_reminderDraft.dateTime}
            onChange={(sd_event) => sd_setReminderDraft((sd_prev) => ({ ...sd_prev, dateTime: sd_event.target.value }))}
            placeholder="02 апр, 15:00"
          />
        </div>
      </div>
    );
  };

  return (
    <SdDialog open={Boolean(sd_modal)} onOpenChange={(sd_open) => (!sd_open ? sd_closeModal() : null)}>
      <SdDialogContent>
        <SdDialogHeader>
          <SdDialogTitle>{sd_modalTitle()}</SdDialogTitle>
          <SdDialogDescription>
            {sd_modal?.mode === 'delete'
              ? 'Действие необратимо. Проверь, что удаляешь нужную запись.'
              : 'Заполни поля и сохрани изменения.'}
          </SdDialogDescription>
        </SdDialogHeader>

        {sd_renderBody()}

        <SdDialogFooter>
          <SdButton variant="secondary" onClick={sd_closeModal}>
            Отмена
          </SdButton>
          {sd_modal?.mode === 'delete' ? (
            <SdButton variant="danger" onClick={sd_deleteModal}>
              Удалить
            </SdButton>
          ) : (
            <SdButton variant="primary" onClick={sd_saveModal}>
              Сохранить
            </SdButton>
          )}
        </SdDialogFooter>
      </SdDialogContent>
    </SdDialog>
  );
}

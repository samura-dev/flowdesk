import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FileText, CheckCircle2, User, Bell, X } from 'lucide-react';
import type { sd_Client, sd_Project, sd_Reminder, sd_Task } from '@/features/crm/sd_types';

type SdGlobalSearchProps = {
  sd_isOpen: boolean;
  sd_setOpen: (v: boolean) => void;
  sd_clients: sd_Client[];
  sd_projects: sd_Project[];
  sd_tasks: sd_Task[];
  sd_reminders: sd_Reminder[];
  sd_onSelectProject: (id: string) => void;
  sd_onSelectClient: (id: string) => void;
  sd_onSelectTask: (id: string) => void;
  sd_onSelectReminder: (id: string) => void;
};

export function SdGlobalSearch({
  sd_isOpen,
  sd_setOpen,
  sd_clients,
  sd_projects,
  sd_tasks,
  sd_reminders,
  sd_onSelectProject,
  sd_onSelectClient,
  sd_onSelectTask,
  sd_onSelectReminder,
}: SdGlobalSearchProps) {
  const [sd_query, setSdQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (sd_isOpen) {
      setSdQuery('');
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [sd_isOpen]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && sd_isOpen) {
        e.preventDefault();
        sd_setOpen(false);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [sd_isOpen, sd_setOpen]);

  if (!sd_isOpen) return null;

  const q = sd_query.toLowerCase();
  
  const sd_filteredProjects = sd_projects.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)).slice(0, 5);
  const sd_filteredClients = sd_clients.filter(c => c.name.toLowerCase().includes(q) || c.contact.toLowerCase().includes(q)).slice(0, 5);
  const sd_filteredTasks = sd_tasks.filter(t => t.title.toLowerCase().includes(q)).slice(0, 5);
  const sd_filteredReminders = sd_reminders.filter(r => r.text.toLowerCase().includes(q)).slice(0, 5);

  const sd_hasResults = sd_filteredProjects.length > 0 || sd_filteredClients.length > 0 || sd_filteredTasks.length > 0 || sd_filteredReminders.length > 0;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] sm:pt-[20vh] px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => sd_setOpen(false)}
        />
        
        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="sd_glass relative w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl border border-[var(--sd-border-soft)] flex flex-col z-10"
        >
          {/* Input Header */}
          <div className="flex items-center border-b border-[var(--sd-border-soft)] px-4 py-3 gap-3">
            <Search className="h-5 w-5 text-[var(--sd-text-secondary)] shrink-0" />
            <input
              ref={inputRef}
              className="flex-1 bg-transparent text-[var(--sd-text-primary)] placeholder-[var(--sd-text-tertiary)] outline-none text-base"
              placeholder="Поиск по задачам, проектам, клиентам..."
              value={sd_query}
              onChange={(e) => setSdQuery(e.target.value)}
            />
            <button 
              onClick={() => sd_setOpen(false)}
              className="rounded-lg p-1 hover:bg-[var(--sd-bg-hover)] transition-colors text-[var(--sd-text-secondary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Results */}
          <div className="max-h-[60vh] overflow-y-auto p-2 overscroll-contain">
            {!sd_query && !sd_hasResults && (
              <div className="py-12 text-center text-[var(--sd-text-tertiary)] text-sm">
                Начните вводить текст для поиска
              </div>
            )}
            
            {sd_query && !sd_hasResults && (
              <div className="py-12 text-center text-[var(--sd-text-tertiary)] text-sm">
                Ничего не найдено по запросу «{sd_query}»
              </div>
            )}

            {sd_hasResults && (
              <div className="flex flex-col gap-4 py-2">
                
                {sd_filteredProjects.length > 0 && (
                  <div className="flex flex-col gap-1">
                    <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--sd-text-tertiary)] text-left">Проекты</div>
                    {sd_filteredProjects.map(p => (
                      <button 
                        key={p.id}
                        onClick={() => { sd_onSelectProject(p.id); sd_setOpen(false); }}
                        className="group flex items-center gap-3 px-3 py-2 rounded-[14px] hover:bg-[var(--sd-bg-hover)] text-left transition-colors"
                      >
                        <div className="w-8 h-8 rounded-full bg-[var(--sd-bg-glass)] border border-[var(--sd-border-soft)] flex items-center justify-center shrink-0">
                          <FileText className="h-4 w-4 text-[var(--sd-text-secondary)] group-hover:text-[var(--sd-accent-primary)] transition-colors" />
                        </div>
                        <div className="flex-1 truncate">
                          <div className="text-sm font-medium text-[var(--sd-text-primary)] group-hover:text-[var(--sd-accent-primary)] transition-colors">{p.title}</div>
                          <div className="text-xs text-[var(--sd-text-secondary)] truncate">{p.status}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {sd_filteredClients.length > 0 && (
                  <div className="flex flex-col gap-1">
                    <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--sd-text-tertiary)] text-left">Клиенты</div>
                    {sd_filteredClients.map(c => (
                      <button 
                        key={c.id}
                        onClick={() => { sd_onSelectClient(c.id); sd_setOpen(false); }}
                        className="group flex items-center gap-3 px-3 py-2 rounded-[14px] hover:bg-[var(--sd-bg-hover)] text-left transition-colors"
                      >
                        <div className="w-8 h-8 rounded-full bg-[var(--sd-bg-glass)] border border-[var(--sd-border-soft)] flex items-center justify-center shrink-0">
                          <User className="h-4 w-4 text-[var(--sd-text-secondary)] group-hover:text-[var(--sd-accent-primary)] transition-colors" />
                        </div>
                        <div className="flex-1 truncate">
                          <div className="text-sm font-medium text-[var(--sd-text-primary)] group-hover:text-[var(--sd-accent-primary)] transition-colors">{c.name}</div>
                          <div className="text-xs text-[var(--sd-text-secondary)] truncate">{c.contact}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {sd_filteredTasks.length > 0 && (
                  <div className="flex flex-col gap-1">
                    <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--sd-text-tertiary)] text-left">Задачи</div>
                    {sd_filteredTasks.map(t => (
                      <button 
                        key={t.id}
                        onClick={() => { sd_onSelectTask(t.id); sd_setOpen(false); }}
                        className="group flex items-center gap-3 px-3 py-2 rounded-[14px] hover:bg-[var(--sd-bg-hover)] text-left transition-colors"
                      >
                        <div className="w-8 h-8 rounded-full bg-[var(--sd-bg-glass)] border border-[var(--sd-border-soft)] flex items-center justify-center shrink-0">
                          <CheckCircle2 className="h-4 w-4 text-[var(--sd-text-secondary)] group-hover:text-[var(--sd-accent-primary)] transition-colors" />
                        </div>
                        <div className="flex-1 truncate">
                          <div className="text-sm font-medium text-[var(--sd-text-primary)] group-hover:text-[var(--sd-accent-primary)] transition-colors">{t.title}</div>
                          <div className="text-xs text-[var(--sd-text-secondary)] truncate">{t.status} • {t.due || 'Без срока'}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {sd_filteredReminders.length > 0 && (
                  <div className="flex flex-col gap-1">
                    <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--sd-text-tertiary)] text-left">Напоминания</div>
                    {sd_filteredReminders.map(r => (
                      <button 
                        key={r.id}
                        onClick={() => { sd_onSelectReminder(r.id); sd_setOpen(false); }}
                        className="group flex items-center gap-3 px-3 py-2 rounded-[14px] hover:bg-[var(--sd-bg-hover)] text-left transition-colors"
                      >
                        <div className="w-8 h-8 rounded-full bg-[var(--sd-bg-glass)] border border-[var(--sd-border-soft)] flex items-center justify-center shrink-0">
                          <Bell className="h-4 w-4 text-[var(--sd-text-secondary)] group-hover:text-[var(--sd-accent-primary)] transition-colors" />
                        </div>
                        <div className="flex-1 truncate">
                          <div className="text-sm font-medium text-[var(--sd-text-primary)] group-hover:text-[var(--sd-accent-primary)] transition-colors">{r.text}</div>
                          <div className="text-xs text-[var(--sd-text-secondary)] truncate">{r.dateTime}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                
              </div>
            )}
          </div>
          
          {/* Footer */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--sd-border-soft)] bg-[var(--sd-bg-glass)]">
            <span className="text-[10px] text-[var(--sd-text-tertiary)] uppercase flex items-center gap-1 font-medium">
              Made for FlowDesk
            </span>
            <span className="text-[10px] text-[var(--sd-text-tertiary)] uppercase tracking-wider font-medium flex items-center gap-1">
              Навигация <span className="px-1 border border-[var(--sd-border-soft)] rounded-[4px] bg-[var(--sd-bg)]/50">ESC</span> для выхода
            </span>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}

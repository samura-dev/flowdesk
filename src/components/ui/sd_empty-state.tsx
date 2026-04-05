import { FolderSearch } from 'lucide-react';
import type { ReactNode } from 'react';
import { SdButton } from '@/components/ui/sd_button';
import { sd_cn } from '@/lib/sd_cn';

type SdEmptyStateProps = {
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
  icon?: ReactNode;
  className?: string;
};

export function SdEmptyState({
  title,
  description,
  actionText,
  onAction,
  icon,
  className,
}: SdEmptyStateProps) {
  return (
    <div
      className={sd_cn(
        'flex min-h-52 flex-col items-center justify-center gap-4 rounded-[24px] border border-dashed border-[var(--sd-border-strong)] bg-[var(--sd-bg-glass)] p-8 text-center shadow-[var(--sd-shadow-card)]',
        className,
      )}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-[16px] border border-[color:rgba(42,168,149,0.22)] bg-[color:rgba(42,168,149,0.08)] dark:border-[var(--sd-border-soft)] dark:bg-[var(--sd-bg-elevated)]">
        {icon ?? <FolderSearch className="h-6 w-6 text-[var(--sd-text-secondary)]" />}
      </div>
      <div className="max-w-md space-y-2">
        <h3 className="sd_heading text-2xl font-bold tracking-[-0.03em] text-[var(--sd-text-primary)]">{title}</h3>
        <p className="text-sm leading-6 text-[var(--sd-text-secondary)]">{description}</p>
      </div>
      {actionText && onAction ? (
        <SdButton
          variant="primary"
          className="h-10 rounded-[12px] px-5 shadow-none transition-all hover:-translate-y-[1px]"
          onClick={onAction}
        >
          {actionText}
        </SdButton>
      ) : null}
    </div>
  );
}

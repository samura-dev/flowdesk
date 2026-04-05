import type * as React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';

type sd_UseHoldSortParams = {
  sd_ids: string[];
  sd_onMove: (sd_fromId: string, sd_toId: string) => void;
  sd_enabled?: boolean;
  sd_delayMs?: number;
};

export function useSdHoldSort({
  sd_ids,
  sd_onMove,
  sd_enabled = false,
  sd_delayMs = 1000,
}: sd_UseHoldSortParams) {
  const [sd_holdReadyId, setSdHoldReadyId] = useState<string | null>(null);
  const [sd_draggingId, setSdDraggingId] = useState<string | null>(null);

  const sd_holdTimerRef = useRef<number | null>(null);
  const sd_activePointerIdRef = useRef<number | null>(null);
  const sd_activeItemIdRef = useRef<string | null>(null);
  const sd_lastTargetIdRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (sd_holdTimerRef.current) window.clearTimeout(sd_holdTimerRef.current);
    };
  }, []);

  const sd_canSort = useMemo(() => sd_enabled && sd_ids.length > 1, [sd_enabled, sd_ids.length]);

  const sd_clearHold = () => {
    if (sd_holdTimerRef.current) {
      window.clearTimeout(sd_holdTimerRef.current);
      sd_holdTimerRef.current = null;
    }
  };

  const sd_finish = () => {
    sd_clearHold();
    setSdHoldReadyId(null);
    setSdDraggingId(null);
    sd_activePointerIdRef.current = null;
    sd_activeItemIdRef.current = null;
    sd_lastTargetIdRef.current = null;
  };

  const sd_getTargetIdFromPoint = (sd_x: number, sd_y: number) => {
    const sd_node = document.elementFromPoint(sd_x, sd_y);
    const sd_target = sd_node?.closest<HTMLElement>('[data-sd-sort-id]');
    return sd_target?.dataset.sdSortId ?? null;
  };

  const sd_getItemProps = (sd_id: string) => {
    return {
      'data-sd-sort-id': sd_id,
      draggable: false,
      onPointerDown: (sd_event: React.PointerEvent<HTMLElement>) => {
        if (!sd_canSort) return;
        if (sd_event.pointerType === 'mouse' && sd_event.button !== 0) return;

        const sd_target = sd_event.target as HTMLElement;
        if (sd_target.closest('button, a, input, textarea, select, [data-sd-no-drag="true"]')) return;

        sd_activePointerIdRef.current = sd_event.pointerId;
        sd_activeItemIdRef.current = sd_id;
        sd_lastTargetIdRef.current = null;
        sd_event.currentTarget.setPointerCapture(sd_event.pointerId);

        sd_clearHold();
        if (sd_delayMs <= 0) {
          setSdHoldReadyId(sd_id);
          setSdDraggingId(sd_id);
          return;
        }
        sd_holdTimerRef.current = window.setTimeout(() => {
          setSdHoldReadyId(sd_id);
          setSdDraggingId(sd_id);
        }, sd_delayMs);
      },
      onPointerMove: (sd_event: React.PointerEvent<HTMLElement>) => {
        if (!sd_canSort) return;
        if (sd_activePointerIdRef.current !== sd_event.pointerId) return;
        if (!sd_draggingId) return;

        sd_event.preventDefault();
        const sd_targetId = sd_getTargetIdFromPoint(sd_event.clientX, sd_event.clientY);
        if (!sd_targetId || sd_targetId === sd_draggingId) return;
        if (sd_lastTargetIdRef.current === sd_targetId) return;

        sd_lastTargetIdRef.current = sd_targetId;
        sd_onMove(sd_draggingId, sd_targetId);
      },
      onPointerUp: () => {
        sd_finish();
      },
      onPointerCancel: () => {
        sd_finish();
      },
      onLostPointerCapture: () => {
        sd_finish();
      },
    };
  };

  return {
    sd_draggingId,
    sd_holdReadyId,
    sd_getItemProps,
  };
}

"use client";

import { useRef } from "react";
import type { Room, SelectionState } from "@/types/scheduler";
import { ReservationBlock } from "./ReservationBlock";
import { SelectionLayer } from "./SelectionLayer";
import { TOTAL_WIDTH, ROW_HEIGHT, hasConflict } from "@/lib/scheduler";

interface Props {
  room: Room;
  selection: SelectionState;
  hoverMin: number | null;
  onMouseMove: (offsetX: number) => void;
  onMouseLeave: () => void;
  onClick: (offsetX: number, roomId: number) => void;
}

export function SchedulerRow({
  room,
  selection,
  hoverMin,
  onMouseMove,
  onMouseLeave,
  onClick,
}: Props) {
  const rowRef = useRef<HTMLDivElement>(null);

  const getOffsetX = (e: React.MouseEvent) => {
    const rect = rowRef.current!.getBoundingClientRect();
    return e.clientX - rect.left;
  };

  // Verifica conflito para colorir o preview de vermelho
  const conflictPreview =
    selection.phase === "selecting" &&
    selection.roomId === room.id &&
    hoverMin !== null &&
    hoverMin > (selection.startMin ?? 0)
      ? hasConflict(selection.startMin!, hoverMin, room.reservations)
      : false;

  // Ordena para calcular adjacencias corretamente
  const sorted = [...room.reservations].sort((a, b) => a.startMin - b.startMin);

  return (
    <div
      ref={rowRef}
      className="relative cursor-pointer"
      style={{ width: TOTAL_WIDTH, height: ROW_HEIGHT }}
      onMouseMove={(e) => onMouseMove(getOffsetX(e))}
      onMouseLeave={onMouseLeave}
      onClick={(e) => onClick(getOffsetX(e), room.id)}
    >
      <div className="absolute inset-x-0 bottom-0 h-px bg-gray-100" />

      {sorted.map((r, i) => (
        <ReservationBlock
          key={r.id}
          reservation={r}
          adjacentLeft={sorted[i - 1]?.endMin === r.startMin}
          adjacentRight={sorted[i + 1]?.startMin === r.endMin}
        />
      ))}

      <SelectionLayer
        selection={selection}
        hoverMin={hoverMin}
        roomId={room.id}
        hasConflictPreview={conflictPreview}
      />
    </div>
  );
}

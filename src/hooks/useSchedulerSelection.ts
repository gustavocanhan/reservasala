"use client";

import { useState, useCallback } from "react";
import type { SelectionState, SelectedSlot, Room } from "@/types/scheduler";
import {
  pixelsToMinutes,
  isMinuteOccupied,
  hasConflict,
} from "@/lib/scheduler";

// Encapsula toda a logica de estado da selecao num hook reutilizavel
// Recebe as salas (para validar conflitos) e a data selecionada
// Retorna o estado atual + handlers para os eventos do mouse
export function useSchedulerSelection(rooms: Room[], date: Date) {
  const [selection, setSelection] = useState<SelectionState>({
    phase: "idle",
    roomId: null,
    startMin: null,
    endMin: null,
  });

  const [hoverMin, setHoverMinState] = useState<number | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2200);
  }, []);

  const reset = useCallback(() => {
    setSelection({
      phase: "idle",
      roomId: null,
      startMin: null,
      endMin: null,
    });
  }, []);

  const handleClick = useCallback(
    (offsetX: number, roomId: number) => {
      const min = pixelsToMinutes(offsetX);
      const room = rooms.find((r) => r.id === roomId)!;

      // Selecao completa: qualquer clique limpa
      if (selection.phase === "selected") {
        reset();
        return;
      }

      if (selection.phase === "selecting") {
        // Mesmo ponto de inicio -> cancela
        if (roomId === selection.roomId && min === selection.startMin) {
          reset();
          return;
        }
        // Antes do inicio -> redefine o inicio
        if (min <= (selection.startMin ?? 0)) {
          if (isMinuteOccupied(min, room.reservations)) {
            showToast(
              "Não é possível iniciar a reserva em um horário ocupado.",
            );
            return;
          }
          setSelection((s) => ({ ...s, roomId, startMin: min }));
          return;
        }
        // Depois do inicio -> tenta finalizar
        if (hasConflict(selection.startMin!, min, room.reservations)) {
          showToast(
            "O horário selecionado conflita com uma reserva existente.",
          );
          return;
        }
        setSelection((s) => ({ ...s, roomId, endMin: min, phase: "selected" }));
        return;
      }

      // Idle: define o inicio da selecao
      if (isMinuteOccupied(min, room.reservations)) {
        showToast("Não é possível iniciar a reserva em um horário ocupado.");
        return;
      }
      setSelection({ phase: "selecting", roomId, startMin: min, endMin: null });
    },
    [selection, rooms, showToast, reset],
  );

  // Monta o slot com todos os dados necessarios para exibir a selecao
  const getSelectedSlot = useCallback((): SelectedSlot | null => {
    if (
      selection.phase !== "selected" ||
      selection.roomId === null ||
      selection.startMin === null ||
      selection.endMin === null
    ) {
      return null;
    }

    const room = rooms.find((r) => r.id === selection.roomId)!;

    return {
      roomId: room.id,
      roomName: room.name,
      roomFloor: room.floor,
      date,
      startMin: selection.startMin,
      endMin: selection.endMin,
    };
  }, [selection, rooms, date]);

  return {
    selection,
    hoverMin,
    toastMsg,
    setHoverMin: (px: number | null) =>
      setHoverMinState(px !== null ? pixelsToMinutes(px) : null),
    handleClick,
    reset,
    getSelectedSlot,
  };
}

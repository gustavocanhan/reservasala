"use client";

import type { Room, SelectedSlot } from "@/types/scheduler";
import { useSchedulerSelection } from "@/hooks/useSchedulerSelection";
import { SchedulerRuler } from "./SchedulerRuler";
import { SchedulerRow } from "./SchedulerRow";
import {
  minutesToTime,
  formatDuration,
  TOTAL_WIDTH,
  ROW_HEIGHT,
} from "@/lib/scheduler";

const ROOMS: Room[] = [
  {
    id: 1,
    name: "Sala 1",
    floor: "1º Andar",
    reservations: [
      {
        id: "r1",
        name: "Reunião Equipe",
        startMin: 60,
        endMin: 120,
        status: "aprovada",
      },
      {
        id: "r2",
        name: "1:1 Pedro",
        startMin: 120,
        endMin: 150,
        status: "pendente",
      },
      {
        id: "r3",
        name: "Sprint Review",
        startMin: 240,
        endMin: 300,
        status: "aprovada",
      },
      {
        id: "r4",
        name: "Apresentação Q3",
        startMin: 510,
        endMin: 540,
        status: "cancelada",
      },
    ],
  },
  {
    id: 2,
    name: "Sala 2",
    floor: "2º Andar",
    reservations: [
      {
        id: "r5",
        name: "Workshop Design",
        startMin: 90,
        endMin: 180,
        status: "aprovada",
      },
      {
        id: "r6",
        name: "Entrevista",
        startMin: 300,
        endMin: 360,
        status: "pendente",
      },
      {
        id: "r7",
        name: "Demo Day",
        startMin: 360,
        endMin: 420,
        status: "aprovada",
      },
      {
        id: "r8",
        name: "Reunião Board",
        startMin: 480,
        endMin: 510,
        status: "cancelada",
      },
    ],
  },
];

interface Props {
  date: Date;
  onReserve: (slot: SelectedSlot) => void;
}

export function Scheduler({ date, onReserve }: Props) {
  const {
    selection,
    hoverMin,
    toastMsg,
    setHoverMin,
    handleClick,
    getSelectedSlot,
  } = useSchedulerSelection(ROOMS, date);

  const slot = getSelectedSlot();

  const footerText = (() => {
    if (selection.phase === "idle")
      return "Clique em um horário para iniciar a reserva.";
    if (selection.phase === "selecting") {
      const room = ROOMS.find((r) => r.id === selection.roomId)!;
      return `${room.name} · Início: ${minutesToTime(selection.startMin!)} · Clique para definir o término.`;
    }
    if (slot) {
      const dur = formatDuration(slot.endMin - slot.startMin);
      return `${slot.roomName} · ${minutesToTime(slot.startMin)} - ${minutesToTime(slot.endMin)} (${dur}) · Clique para limpar`;
    }
    return "";
  })();

  return (
    <div className="space-y-3">
      {/* Legenda */}
      <div className="flex gap-4 text-xs text-gray-500">
        {[
          {
            label: "Aprovada",
            bg: "bg-emerald-100",
            border: "border-emerald-500",
          },
          {
            label: "Pendente",
            bg: "bg-yellow-100",
            border: "border-yellow-500",
          },
          { label: "Cancelada", bg: "bg-red-100", border: "border-red-500" },
        ].map(({ label, bg, border }) => (
          <span key={label} className="flex items-center gap-1.5">
            <span
              className={`w-2.5 h-2.5 rounded-sm ${bg} border ${border}`}
            ></span>
            {label}
          </span>
        ))}
      </div>

      <div className="flex border border-gray-200 rounded-lg overflow-hidden">
        {/* Coluna esquerda: andar + nome da sala */}
        <div className="flex shrink-0 w-16 border-r border-gray-200 bg-gray-50">
          <div className="h-7">
            {ROOMS.map((room) => (
              <div
                key={room.id}
                className="flex flex-col items-center justify-center gap-0.5 border-t border-gray-100"
                style={{ height: ROW_HEIGHT }}
              >
                {/* Andar */}
                <span className="text-[10px] text-gray-400 leading-none">
                  {room.floor}
                </span>
                {/* Nome da sala */}
                <span className="text-xs font-medium text-gray-600 leading-none">
                  {room.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Area rolavel */}
        <div className="overflow-x-auto">
          <div style={{ width: TOTAL_WIDTH }}>
            {/* Toast de erro */}
            <div className="relative">
              {toastMsg && (
                <div className="absolute top-1 left-1/2 -translate-x-1/2 z-50 bg-red-50 text-red-600 text-xs px-4 py-1.5 rounded-full whitespace-nowrap shadow-sm border border-red-200">
                  {toastMsg}
                </div>
              )}
            </div>

            <SchedulerRuler />

            {ROOMS.map((room) => (
              <SchedulerRow
                key={room.id}
                room={room}
                selection={selection}
                hoverMin={hoverMin}
                onMouseMove={(offsetX) => setHoverMin(offsetX)}
                onMouseLeave={() => setHoverMin(null)}
                onClick={(offsetX, roomId) => handleClick(offsetX, roomId)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Rodape */}
      <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-lg">
        <p className="flex-1 text-sm text-gray-500">{footerText}</p>
        <button
          onClick={() => slot && onReserve(slot)}
          disabled={!slot}
          className="shrink-0 px-4 py-2 text-sm font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 disabled::opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Reservar sala
        </button>
      </div>
    </div>
  );
}

import type { Reservation } from "@/types/scheduler";
import { minutesToPixels, minutesToTime, STATUS_STYLES } from "@/lib/scheduler";

interface Props {
  reservation: Reservation;
  adjacentLeft?: boolean; // remove border-radius se tiver reserva colada à esquerda
  adjacentRight?: boolean; // remove border-radius se tiver reserva colada à direita
}

// Bloco visual de uma reserva existente, posicionado de forma absoluta
export function ReservationBlock({
  reservation,
  adjacentLeft,
  adjacentRight,
}: Props) {
  const { bg, border, text } = STATUS_STYLES[reservation.status];
  const left = minutesToPixels(reservation.startMin);
  const width = minutesToPixels(reservation.endMin - reservation.startMin);

  const radiusLeft = adjacentLeft ? "0" : "3px";
  const radiusRigth = adjacentRight ? "0" : "3px";

  return (
    <div
      className={`absolute top-1 bottom-1 flex items-center px-2 overflow-hidden border-l-2 ${bg} ${border}`}
      style={{
        left,
        width,
        borderRadius: `${radiusLeft} ${radiusRigth} ${radiusRigth} ${radiusLeft}`,
      }}
    >
      <span
        className={`text-[11px] font-medium truncate flex-1 min-w-0 ${text}`}
      >
        {reservation.name}
      </span>
      <span className={`text-[10px] font-mono shrink-0 ml-1 `}>
        {minutesToTime(reservation.startMin)}–
        {minutesToTime(reservation.endMin)}
      </span>
    </div>
  );
}

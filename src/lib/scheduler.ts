import type { Reservation, ReservationStatus } from "@/types/scheduler";

// Hora de inicio e fim visiveis na regua
export const HOUR_START = 8;
export const HOUR_END = 19;
export const TOTAL_HOURS = HOUR_END - HOUR_START;

// Largura em pixels
export const PIXELS_PER_HOUR = 86;

// Snap de selecao: minimo de 30 em 30 minutos;
export const SNAP_MINUTES = 30;

// Largura total da regua em pixels
export const TOTAL_WIDTH = TOTAL_HOURS * PIXELS_PER_HOUR;

// Altura de cada linha de sala
export const ROW_HEIGHT = 70;

// --- Conversoes ---

// Converte pixels (posicao do clique) em minutos com snap
// Ex: 76px -> 60min, 38px -> 30min, 114px -> 90min (depois de HOUR_START)
export function pixelsToMinutes(px: number): number {
  const raw = (Math.max(0, Math.min(px, TOTAL_WIDTH)) / PIXELS_PER_HOUR) * 60;
  return Math.round(raw / SNAP_MINUTES) * SNAP_MINUTES;
}

// Converte minutos em pixels (posicao na regua)
// Ex: 60min -> 76px, 30min -> 38px, 90min -> 114px (depois de HOUR_START)
export function minutesToPixels(min: number): number {
  return (min / 60) * PIXELS_PER_HOUR;
}

// Converte minutos em string de horario legivel
// Ex: 120 min -> ""8:00 (se HOUR_START = 6)
export function minutesToTime(min: number): string {
  const totalMinutes = HOUR_START * 60 + min;
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${h}:${String(m).padStart(2, "0")}`;
}

// Formata duração em texto amigável
// Ex: 90 min -> "1h 30m"
export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h > 0 && m > 0) return `${h}h ${m}min`;
  if (h > 0) return `${h}h`;
  return `${m}min`;
}

// Formata Date para exibicao por extenso
// Ex: 2024-06-17 -> "17 de junho de 2024"
export function formatDate(date: Date): string {
  const days = [
    "Domingo",
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado",
  ];
  const months = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ];

  return `${days[date.getDay()]}, ${date.getDate()} de ${months[date.getMonth()]} de ${date.getFullYear()}`;
}

// Formata Date para valor do input type="date"
// Ex: 2024-06-17 -> "2024-06-17"
export function toInputValue(date: Date): string {
  return date.toISOString().split("T")[0];
}

// Cria um novo Date deslocado por N dias sem alterar o original
export function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

// --- Validacoes ---

// Verifica se um minuto cai dentro de alguma reserva existente
// Usado para bloquear o clique de inicio em horario ocupado
export function isMinuteOccupied(
  min: number,
  reservations: Reservation[],
): boolean {
  return reservations.some((r) => min >= r.startMin && min < r.endMin);
}

// Verifica se um intervalo colide com alguma reserva existente
// Usado para bloquear a selecao de fim invalida
export function hasConflict(
  start: number,
  end: number,
  reservations: Reservation[],
): boolean {
  return reservations.some((r) => start < r.endMin && end > r.startMin);
}

// --- Estilo por status ---

// Retorna as classes para cada status de reserva
export const STATUS_STYLES: Record<
  ReservationStatus,
  { bg: string; border: string; text: string }
> = {
  aprovada: {
    bg: "bg-emerald-100",
    border: "border-emerald-500",
    text: "text-emerald-900",
  },
  pendente: {
    bg: "bg-yellow-100",
    border: "border-yellow-500",
    text: "text-yellow-900",
  },
  cancelada: {
    bg: "bg-red-100",
    border: "border-red-500",
    text: "text-red-900",
  },
};

// Define os estados possiveis da selecao
// idle - nenhuma selecao ativa
// selecting - usuario clicou o inicio, aguardando o fim
// selected - intervalo completo selecionado
export type SelectionPhase = "idle" | "selecting" | "selected";

// Status visual de uma reserva já existente
export type ReservationStatus = "aprovada" | "pendente" | "cancelada";

// Representa uma reserva já cadastrada no sistema
export interface Reservation {
  id: string;
  name: string;
  startMin: number;
  endMin: number;
  status: ReservationStatus;
}

// Representa uma sala
export interface Room {
  id: number;
  name: string;
  floor: string;
  reservations: Reservation[];
}

// Estado da seleção atual do usuário
export interface SelectionState {
  phase: SelectionPhase;
  roomId: number | null;
  startMin: number | null;
  endMin: number | null;
}

// O que e exposto para quem abrir o modal de reserva
export interface SelectedSlot {
  roomId: number;
  roomName: string;
  roomFloor: string;
  date: Date;
  startMin: number;
  endMin: number;
}

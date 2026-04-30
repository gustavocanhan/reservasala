import type { SelectionState } from "@/types/scheduler";
import { minutesToPixels, minutesToTime } from "@/lib/scheduler";

interface Props {
  selection: SelectionState;
  hoverMin: number | null;
  roomId: number;
  hasConflictPreview: boolean; // preview fica vermelho se colidir
}

// Camada de feedback visual da selecao do usuario
export function SelectionLayer({
  selection,
  hoverMin,
  roomId,
  hasConflictPreview,
}: Props) {
  const isThisRoom = selection.roomId === roomId;

  const showStart = selection.phase === "selecting" && isThisRoom;
  const showPreview =
    showStart && hoverMin !== null && hoverMin > (selection.startMin ?? 0);
  const showSelected = selection.phase === "selected" && isThisRoom;

  return (
    <div className="pointer-events-none absolute inset-0">
      {/* Marcador de inicio: linha verde + pill com horario */}
      {showStart && (
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-emerald-500 z-10"
          style={{ left: minutesToPixels(selection.startMin!) }}
        >
          <span className="absolute top-1.5 left-1 bg-emerald-100 text-emerald-900 text-[11px] font-mono font-medium px-1.5 py-0.5 rounded whitespace-nowrap">
            {minutesToTime(selection.startMin!)}
          </span>
        </div>
      )}

      {/* Preview translucido (verde ou vermelho se colidir) */}
      {showPreview && (
        <div
          className={`absolute top-1 bottom-1 z-10 ${hasConflictPreview ? "bg-red-500/10" : "bg-emerald-500/10"}`}
          style={{
            left: minutesToPixels(selection.startMin!),
            width: minutesToPixels(hoverMin! - selection.startMin!),
          }}
        />
      )}

      {/* Selecao confirmada: faixa com pill de inicio e fim */}
      {showSelected && (
        <div
          className="absolute top-1 bottom-1 bg-emerald-500/15 border-x-2 border-emerald-500 z-10"
          style={{
            left: minutesToPixels(selection.startMin!),
            width: minutesToPixels(selection.endMin! - selection.startMin!),
          }}
        >
          <span className="absolute top-1.5 left-1 bg-emerald-100 text-emerald-900 text-[11px] font-mono font-medium px-1.5 py-0.5 rounded whitespace-nowrap">
            {minutesToTime(selection.startMin!)}
          </span>
          <span className="absolute top-1.5 right-1 bg-emerald-100 text-emerald-900 text-[11px] font-mono font-medium px-1.5 py-0.5 rounded whitespace-nowrap">
            {minutesToTime(selection.endMin!)}
          </span>
        </div>
      )}
    </div>
  );
}

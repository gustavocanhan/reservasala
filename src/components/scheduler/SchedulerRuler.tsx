import { HOUR_START, HOUR_END, PIXELS_PER_HOUR } from "@/lib/scheduler";

// Renderiza a linha de horas no topo do scheduler
export function SchedulerRuler() {
  const hours = Array.from(
    { length: HOUR_END - HOUR_START + 1 },
    (_, i) => HOUR_START + i,
  );

  return (
    <div className="relative h-7 select-none">
      {hours.map((h) => {
        const x = (h - HOUR_START) * PIXELS_PER_HOUR;
        const isFirst = h === HOUR_START;
        const isLast = h === HOUR_END;

        return (
          <span key={h}>
            {/* Label da hora cheia */}
            <span
              className="absolute top-1 text-[11px] text-gray-400 font-mono"
              style={{
                left: x,
                transform: isFirst
                  ? "none"
                  : isLast
                    ? "translateX(-100%)"
                    : "translateX(-50%)",
              }}
            >
              {h}h
            </span>

            {/* Linha vertical da hora cheia */}
            {!isLast && (
              <span
                className="absolute bottom-0 top-5 w-px bg-gray-200"
                style={{ left: x }}
              />
            )}

            {/* Marcação e label de 30min */}
            {!isLast && (
              <>
                <span
                  className="absolute bottom-0 top-5 w-px bg-gray-100"
                  style={{ left: x + PIXELS_PER_HOUR / 2 }}
                />
                <span
                  className="absolute top-2 text-[10px] text-gray-300 font-mono"
                  style={{
                    left: x + PIXELS_PER_HOUR / 2,
                    transform: "translateX(-50%)",
                  }}
                >
                  30
                </span>
              </>
            )}
          </span>
        );
      })}
    </div>
  );
}

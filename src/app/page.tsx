"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { Scheduler } from "@/components/scheduler/Scheduler";
import type { SelectedSlot } from "@/types/scheduler";
import {
  minutesToTime,
  formatDate,
  toInputValue,
  addDays,
} from "@/lib/scheduler";

export default function Home() {
  const [date, setDate] = useState<Date>(new Date());
  const [pendingSlot, setPendingSlot] = useState<SelectedSlot | null>(null);

  return (
    <main className="min-h-screen bg-white p-6 md:p-10">
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Reserva de Salas
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Selecione a data, sala e horário
          </p>
        </div>

        {/* Navegacao de data */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDate((d) => addDays(d, -1))}
            className="p-1.5 roundes-lg border border-gray-200 hover:bg-gray-50 transition-colors text-gray-500"
          >
            <ChevronLeft size={16} />
          </button>

          {/* Data por extenso + icone que abre o date picker nativo */}
          <div className="relative flex items-center gap-2">
            <span className="text-sm font-medium text-gray-800">
              {formatDate(date)}
            </span>
            <label className="cursor-pointer text-gray-400 hover:text-gray-600 transition-colors">
              <Calendar size={15} />

              {/*
                Input escondido atrás do ícone.
                O "+ T00:00:00" é obrigatório: sem ele, "YYYY-MM-DD" é
                interpretado como UTC e vira um dia antes em UTC-3 (São Paulo).
              */}
              <input
                type="date"
                value={toInputValue(date)}
                onChange={(e) => {
                  if (e.target.value)
                    setDate(new Date(e.target.value + "T00:00:00"));
                }}
                className="absolute inset-0 opacity-0 cursor-pointer w-full"
              />
            </label>
          </div>

          {/* Proximo dia */}
          <button
            onClick={() => setDate((d) => addDays(d, 1))}
            className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors text-gray-500"
          >
            <ChevronRight size={16} />
          </button>

          {/* Atalho para hoje */}
          <button
            onClick={() => setDate(new Date())}
            className="ml-1 px-3 py-1.5 text-xs rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
          >
            Hoje
          </button>
        </div>

        <Scheduler date={date} onReserve={(slot) => setPendingSlot(slot)} />

        {/* Modal de confirmação */}
        {pendingSlot && (
          <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">
                Confirmar Reserva
              </h2>

              <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span className="text-gray-500">Data</span>
                  <span className="font-medium">
                    {formatDate(pendingSlot.date)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Sala</span>
                  <span className="font-medium">{pendingSlot.roomName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Andar</span>
                  <span className="font-medium">{pendingSlot.roomFloor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Horário</span>
                  <span className="font-medium">
                    {minutesToTime(pendingSlot.startMin)} –{" "}
                    {minutesToTime(pendingSlot.endMin)}
                  </span>
                </div>
              </div>

              {/* Campos do solicitante */}
              <input
                type="text"
                placeholder="Seu nome"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <input
                type="email"
                placeholder="Seu e-mail"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />

              <div className="flex gap-3 pt-1">
                <button
                  onClick={() => setPendingSlot(null)}
                  className="flex-1 py-2 text-sm rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    // Aqui você chama sua API para salvar a reserva
                    console.log("Reservar:", pendingSlot);
                    setPendingSlot(null);
                  }}
                  className="flex-1 py-2 text-sm rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors"
                >
                  Confirmar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

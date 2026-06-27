import React, { useState, useEffect } from "react";
import { DialogueSession } from "@/types";
import Card from "./ui/Card";
import Button from "./ui/Button";

interface HistoryScreenProps {
  onStartNew: () => void;
}

export default function HistoryScreen({ onStartNew }: HistoryScreenProps) {
  const [sessions, setSessions] = useState<DialogueSession[]>([]);
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("pon_el_tema_history");
      if (stored) {
        setSessions(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Error reading history in HistoryScreen:", e);
    }
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedSessionId(expandedSessionId === id ? null : id);
  };

  const handleClearHistory = () => {
    if (confirm("¿Estás seguro de que deseas borrar todo el historial?")) {
      localStorage.removeItem("pon_el_tema_history");
      setSessions([]);
    }
  };

  return (
    <Card variant="white" className="w-full max-w-lg flex flex-col h-[580px] shadow-pastel hover:shadow-pastel-hover">
      {/* Header */}
      <div className="flex items-center justify-between border-b pb-4 mb-4">
        <h2 className="text-2xl font-extrabold text-pastel-dark tracking-tight">
          Tu Historial
        </h2>
        {sessions.length > 0 && (
          <button
            onClick={handleClearHistory}
            className="text-xs text-red-400 hover:text-red-500 font-medium transition-colors"
          >
            Borrar todo
          </button>
        )}
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto space-y-3.5 mb-4 pr-1 scrollbar-thin">
        {sessions.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-6 text-gray-400">
            <span className="text-4xl mb-2">💬</span>
            <p className="text-sm font-light">Aún no tienes conversaciones guardadas.</p>
          </div>
        ) : (
          sessions.map((session) => {
            const isExpanded = expandedSessionId === session.id;
            return (
              <div
                key={session.id}
                onClick={() => toggleExpand(session.id)}
                className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer text-left ${
                  isExpanded
                    ? "bg-pastel-purple/10 border-pastel-purple/40 shadow-sm"
                    : "bg-white border-gray-100 hover:border-pastel-purple/20"
                }`}
              >
                <div className="flex justify-between items-start gap-2 mb-1.5">
                  <h4 className="font-semibold text-pastel-dark text-sm line-clamp-1">
                    {session.topic}
                  </h4>
                  <span className="text-[10px] bg-pastel-purple text-pastel-dark font-medium px-2 py-0.5 rounded-full whitespace-nowrap uppercase">
                    {session.voiceConfig.lang === "en-US" ? "EN 🇺🇸" : "ES 🇪🇸"}
                  </span>
                </div>
                <div className="flex justify-between text-[11px] text-gray-400">
                  <span>{session.date}</span>
                  <span>Voz: {session.voiceConfig.gender === "female" ? "Femenina" : "Masculina"}</span>
                </div>

                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-dashed border-pastel-purple/20 text-xs text-pastel-dark leading-relaxed animate-fadeIn">
                    <p className="font-semibold text-pastel-dark/60 uppercase tracking-wider text-[10px] mb-1">
                      Resumen del asistente:
                    </p>
                    <p className="font-light">{session.summary}</p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Menu / Future Options Area (Estética Sesame) */}
      <div className="border-t pt-4 mt-auto">
        <h3 className="text-xs font-bold uppercase tracking-wider text-pastel-dark/50 mb-3 text-left">
          Más opciones (Próximamente)
        </h3>
        <div className="grid grid-cols-3 gap-2.5 mb-5 text-center">
          <div className="p-3 bg-gray-50 border border-dashed border-gray-200 rounded-xl opacity-60">
            <span className="text-lg block mb-1">📊</span>
            <span className="text-[10px] font-medium block">Estadísticas</span>
          </div>
          <div className="p-3 bg-gray-50 border border-dashed border-gray-200 rounded-xl opacity-60">
            <span className="text-lg block mb-1">🏆</span>
            <span className="text-[10px] font-medium block">Logros</span>
          </div>
          <div className="p-3 bg-gray-50 border border-dashed border-gray-200 rounded-xl opacity-60">
            <span className="text-lg block mb-1">⚙️</span>
            <span className="text-[10px] font-medium block">Ajustes</span>
          </div>
        </div>

        <Button
          variant="purple"
          onClick={onStartNew}
          className="w-full py-4 text-base shadow-sm rounded-xl font-bold hover:scale-[1.02]"
        >
          Iniciar Nueva Conversación
        </Button>
      </div>
    </Card>
  );
}

import React from "react";
import { DialogueSession } from "@/types";
import Card from "./ui/Card";
import Button from "./ui/Button";

interface SummaryScreenProps {
  session: DialogueSession;
  onContinue: () => void;
}

export default function SummaryScreen({ session, onContinue }: SummaryScreenProps) {
  // Extract bullet points if summary has them, otherwise create generic items
  const points = session.summary
    .split(/[.·•] |\.|\r?\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 10);

  return (
    <Card variant="white" className="max-w-md w-full hover:shadow-pastel-hover text-center">
      <div className="mb-4 flex justify-center">
        <div className="w-16 h-16 rounded-full bg-pastel-yellow flex items-center justify-center text-3xl">
          📝
        </div>
      </div>

      <h2 className="text-3xl font-extrabold text-pastel-dark mb-1 tracking-tight">
        Resumen del Diálogo
      </h2>
      <p className="text-gray-400 text-xs mb-4">
        {session.date} | Voz: {session.voiceConfig.gender === "female" ? "Femenina" : "Masculina"}
      </p>

      {/* Main Topic Tag */}
      <div className="inline-block bg-pastel-yellow/30 border border-pastel-yellow text-pastel-dark text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
        Tema: {session.topic}
      </div>

      {/* Summary Bullet Points */}
      <div className="text-left bg-pastel-cream/50 border border-gray-100 rounded-2xl p-6 mb-8">
        <h3 className="text-sm font-bold uppercase tracking-wider text-pastel-dark/60 mb-3">
          Puntos clave conversados:
        </h3>
        {points.length > 0 ? (
          <ul className="space-y-2.5">
            {points.map((point, index) => (
              <li key={index} className="text-sm text-pastel-dark leading-relaxed flex items-start gap-2">
                <span className="text-pastel-yellow text-base mt-0.5">✦</span>
                <span>{point}.</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-pastel-dark leading-relaxed">
            {session.summary}
          </p>
        )}
      </div>

      <Button
        variant="yellow"
        onClick={onContinue}
        className="w-full py-4 text-lg hover:scale-[1.02]"
      >
        Ir al Historial
      </Button>
    </Card>
  );
}

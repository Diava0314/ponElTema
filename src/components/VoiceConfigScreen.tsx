import React, { useState } from "react";
import { VoiceConfig } from "@/types";
import Card from "./ui/Card";
import Button from "./ui/Button";

interface VoiceConfigScreenProps {
  onSelect: (config: VoiceConfig) => void;
}

export default function VoiceConfigScreen({ onSelect }: VoiceConfigScreenProps) {
  const [selectedGender, setSelectedGender] = useState<"female" | "male">("female");

  const handleConfirm = () => {
    onSelect({
      gender: selectedGender,
      lang: "es-ES", // Default initial language is Spanish
    });
  };

  return (
    <Card variant="white" className="max-w-md w-full text-center hover:shadow-pastel-hover">
      <h2 className="text-3xl font-extrabold text-gray-100 mb-2 tracking-tight">
        Configuración de Voz
      </h2>
      <p className="text-gray-400 mb-8 font-light">
        Elige la personalidad de la IA que te acompañará en la conversación.
      </p>

      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setSelectedGender("female")}
          className={`flex-1 p-6 rounded-2xl border text-center transition-all duration-200 ${
            selectedGender === "female"
              ? "bg-cyan-500 border-cyan-400 text-black scale-[1.02] shadow-sm font-semibold"
              : "bg-white/5 border-white/10 text-gray-400 hover:border-cyan-500/40"
          }`}
        >
          <div className="text-4xl mb-2">👩‍🦰</div>
          <div className="text-lg">Voz Femenina</div>
          <div className="text-xs mt-1 opacity-80">Clara e intuitiva</div>
        </button>

        <button
          onClick={() => setSelectedGender("male")}
          className={`flex-1 p-6 rounded-2xl border text-center transition-all duration-200 ${
            selectedGender === "male"
              ? "bg-fuchsia-500 border-fuchsia-400 text-white scale-[1.02] shadow-sm font-semibold"
              : "bg-white/5 border-white/10 text-gray-400 hover:border-fuchsia-500/40"
          }`}
        >
          <div className="text-4xl mb-2">👨</div>
          <div className="text-lg">Voz Masculina</div>
          <div className="text-xs mt-1 opacity-80">Serena y pausada</div>
        </button>
      </div>

      <Button
        variant={selectedGender === "female" ? "blue" : "peach"}
        onClick={handleConfirm}
        className="w-full py-4 text-lg hover:scale-[1.02]"
      >
        Confirmar y Continuar
      </Button>
    </Card>
  );
}

import React from "react";

interface VoiceWaveProps {
  isActive: boolean;
}

export default function VoiceWave({ isActive }: VoiceWaveProps) {
  if (!isActive) return <div className="h-6" />;

  return (
    <div className="flex justify-center gap-1.5 h-6 items-center select-none" aria-label="Visualizador de voz activo">
      <span className="w-1 bg-pastel-blue rounded-full h-3.5 animate-bounce" style={{ animationDelay: "0ms" }} />
      <span className="w-1 bg-pastel-blue rounded-full h-5.5 animate-bounce" style={{ animationDelay: "150ms" }} />
      <span className="w-1 bg-pastel-blue rounded-full h-2.5 animate-bounce" style={{ animationDelay: "300ms" }} />
      <span className="w-1 bg-pastel-blue rounded-full h-6 animate-bounce" style={{ animationDelay: "450ms" }} />
      <span className="w-1 bg-pastel-blue rounded-full h-3 animate-bounce" style={{ animationDelay: "600ms" }} />
    </div>
  );
}

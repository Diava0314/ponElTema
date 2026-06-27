import React from "react";
import Card from "./ui/Card";
import Button from "./ui/Button";

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <Card variant="white" className="max-w-md w-full text-center hover:shadow-pastel-hover">
      <div className="mb-6 flex justify-center">
        <div className="w-20 h-20 rounded-full bg-pastel-pink flex items-center justify-center animate-pulse">
          <svg
            className="w-10 h-10 text-pastel-dark"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
            />
          </svg>
        </div>
      </div>

      <h1 className="text-4xl font-extrabold text-pastel-dark mb-4 select-none tracking-tight">
        !! Pon el tema !!
      </h1>
      
      <p className="text-gray-500 mb-8 font-light text-lg leading-relaxed">
        Tu plataforma de diálogo interactivo por voz. Elige un tema, practica idiomas o aprende algo nuevo de manera fluida y dinámica.
      </p>

      <Button
        variant="pink"
        onClick={onStart}
        className="w-full text-lg py-5 rounded-2xl shadow-sm hover:scale-[1.02]"
      >
        Comenzar diálogo
      </Button>
    </Card>
  );
}

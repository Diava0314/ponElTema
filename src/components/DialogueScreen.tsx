import React, { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { VoiceConfig, DialogueSession, Message } from "@/types";
import { useSpeech } from "@/hooks/useSpeech";
import Card from "./ui/Card";
import Button from "./ui/Button";

interface DialogueScreenProps {
  voiceConfig: VoiceConfig;
  onFinish: (session: DialogueSession) => void;
}

type ConversationState = "SPEAKING" | "LISTENING" | "PROCESSING" | "MUTED";

export default function DialogueScreen({ voiceConfig, onFinish }: DialogueScreenProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [status, setStatus] = useState<"idle" | "processing" | "speaking">("idle");
  const [errorText, setErrorText] = useState<string | null>(null);

  // Strict text quality validation
  const isValidSpeechText = (text: string): boolean => {
    const trimmed = text.trim();
    if (trimmed.length < 3) return false;
    const fillerNoises = ["ah", "eh", "oh", "uh", "mh", "mm", "sh", "shh", "ups", "ay", "ja", "je"];
    if (trimmed.length < 4 && fillerNoises.includes(trimmed.toLowerCase())) {
      return false;
    }
    return true;
  };
  
  // Callback when user speech is recognized
  const handleUserSpeech = async (text: string) => {
    if (status === "processing" || status === "speaking") return;
    
    if (!isValidSpeechText(text)) {
      console.log("Speech filtered out (noise/substance check failed):", text);
      triggerAutoListening();
      return;
    }
    
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      text,
      timestamp: Date.now(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    await sendToAI([...messages, userMessage]);
  };

  const {
    isListening,
    isMuted,
    speechSupported,
    activeLang,
    setActiveLang,
    startListening,
    stopListening,
    speak,
    toggleMute,
    cleanupSpeech,
  } = useSpeech({
    config: voiceConfig,
    onTranscriptComplete: handleUserSpeech,
  });



  // Assistant welcome greeting on mount
  useEffect(() => {
    const greetingText = "¿Cuál es el tema para dialogar?";
    
    const initialMessage: Message = {
      id: "greeting",
      role: "assistant",
      text: greetingText,
      timestamp: Date.now(),
    };
    
    setMessages([initialMessage]);

    const timer = setTimeout(() => {
      setStatus("speaking");
      speak(greetingText, () => {
        setStatus("idle");
        if (!isMuted && speechSupported) {
          startListening();
        }
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, [speechSupported]);

  // Auto-listening trigger helper
  const triggerAutoListening = () => {
    if (!isMuted && speechSupported && status === "idle") {
      setTimeout(() => {
        startListening();
      }, 200);
    }
  };

  // Send message history transcript to backend API
  const sendToAI = async (currentMessages: Message[]) => {
    setStatus("processing");
    cleanupSpeech();
    setErrorText(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: currentMessages.map((m) => ({ role: m.role, text: m.text })),
          language: activeLang === "en-US" ? "en" : "es",
        }),
      });

      if (!response.ok) {
        throw new Error("API call error.");
      }

      const data = await response.json();
      
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        text: data.reply,
        timestamp: Date.now(),
      };

      if (data.detectedLanguage) {
        const newLang = data.detectedLanguage === "en" ? "en-US" : "es-ES";
        if (newLang !== activeLang) {
          setActiveLang(newLang);
        }
      }

      setMessages((prev) => [...prev, assistantMessage]);
      setStatus("speaking");

      // Play synthesis voice with release hooks
      speak(data.reply, () => {
        setStatus("idle");
        triggerAutoListening();
      });

    } catch (e: any) {
      console.error("Dialogue API error:", e);
      setErrorText("Problema de conexión con la IA. ¿Intentamos hablar de nuevo?");
      setStatus("idle");
      
      setTimeout(() => {
        setErrorText(null);
        triggerAutoListening();
      }, 3500);
    }
  };



  // Terminate dialogue and fetch final topic synthesis
  const handleFinish = async () => {
    setStatus("processing");
    cleanupSpeech();

    try {
      const response = await fetch("/api/chat/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: messages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      let topic = "Charla General";
      let summary = "Conversación finalizada.";

      if (response.ok) {
        const data = await response.json();
        topic = data.topic;
        summary = data.summary;
      }

      onFinish({
        id: crypto.randomUUID(),
        date: new Date().toLocaleString("es-ES", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        }),
        voiceConfig: {
          gender: voiceConfig.gender,
          lang: activeLang,
        },
        topic,
        messages,
        summary,
      });

    } catch (e) {
      console.error("Failed to generate summary:", e);
      onFinish({
        id: crypto.randomUUID(),
        date: new Date().toLocaleString(),
        voiceConfig: {
          gender: voiceConfig.gender,
          lang: activeLang,
        },
        topic: "Charla sin tema",
        messages,
        summary: "Conversación finalizada sin resumen debido a un error técnico.",
      });
    }
  };

  // Determine current active conversation state
  const getCurrentState = (): ConversationState => {
    if (isMuted) return "MUTED";
    if (status === "processing") return "PROCESSING";
    if (status === "speaking") return "SPEAKING";
    return "LISTENING";
  };

  const currentState = getCurrentState();

  // Color mappings based on status (Dark Premium)
  const orbColors = {
    MUTED: "bg-gray-800 shadow-[0_0_30px_rgba(255,255,255,0.1)] blur-[2px]",
    PROCESSING: "bg-gradient-to-tr from-cyan-500 via-fuchsia-500 to-rose-400 shadow-[0_0_60px_rgba(217,70,239,0.5)] blur-[4px]",
    SPEAKING: "bg-gradient-to-t from-fuchsia-500 to-rose-500 shadow-[0_0_80px_rgba(244,63,94,0.6)] blur-[2px]",
    LISTENING: "bg-gradient-to-tr from-pink-400 via-purple-500 to-cyan-400 shadow-[0_0_50px_rgba(14,165,233,0.5)] blur-[2px]"
  };

  const stateLabels = {
    MUTED: "Micrófono silenciado",
    PROCESSING: "IA procesando...",
    SPEAKING: "IA hablando...",
    LISTENING: "Escuchándote..."
  };

  // Framer motion animation variants for the Orb
  const orbVariants = {
    MUTED: {
      scale: 1,
      transition: { duration: 0.5 }
    },
    PROCESSING: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    SPEAKING: {
      scale: [1, 1.1, 1],
      transition: {
        duration: 1,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    LISTENING: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between p-6 bg-[#0f0f15] text-white overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-white/5 pb-4 mb-2 pt-2 px-2">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isListening && !isMuted ? "bg-cyan-400 animate-ping" : "bg-gray-600"}`} />
          <span className="text-sm font-semibold text-gray-300 tracking-wide">
            {stateLabels[currentState]}
          </span>
        </div>
        <div className="text-xs bg-white/5 text-gray-400 font-medium px-4 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md border border-white/10">
          {activeLang === "es-ES" ? "Español 🇪🇸" : "Inglés 🇺🇸"}
        </div>
      </div>

      {/* Main Central Orb Area */}
      <div className="flex-1 flex flex-col items-center justify-center relative p-8 select-none">
        
        {/* The Central Animated Orb sin iconos, animaciones fluidas líquidas */}
        <motion.div
          variants={orbVariants}
          animate={currentState}
          className={`w-40 h-40 rounded-full transition-colors duration-1000 select-none pointer-events-none z-10 ${orbColors[currentState]}`}
        />

        {/* Minimalist Subtext Feedback (Last speech transcribes or prompt guidance) */}
        <div className="mt-8 max-w-sm text-center z-10 relative">
          {errorText ? (
            <p className="text-xs text-red-400 bg-red-500/20 border border-red-500/30 py-1.5 px-4 rounded-full inline-block animate-fadeIn">
              {errorText}
            </p>
          ) : (
            <p className="text-sm font-light text-gray-400 italic line-clamp-2 h-10 px-4 leading-relaxed animate-fadeIn">
              {messages.length > 0 && messages[messages.length - 1].role === "user"
                ? `"${messages[messages.length - 1].text}"`
                : ""}
            </p>
          )}
        </div>
      </div>

      {/* Controls Footer */}
      <div className="flex justify-center items-center gap-4 pb-4 w-full">
        {/* Mute Button */}
        <button
          onClick={toggleMute}
          className={`p-4 rounded-full border transition-all ${
            isMuted
              ? "bg-red-500/20 border-red-500/50 text-red-400"
              : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10"
          }`}
          title={isMuted ? "Activar Micrófono" : "Silenciar Micrófono"}
        >
          {isMuted ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          )}
        </button>

        {/* Finish Button */}
        <button
          onClick={handleFinish}
          disabled={messages.length < 2 || status === "processing"}
          className="text-sm font-bold shadow-sm rounded-full py-4 px-8 transition-all bg-gradient-to-r from-rose-500 to-fuchsia-600 hover:from-rose-400 hover:to-fuchsia-500 text-white disabled:opacity-50 disabled:grayscale"
        >
          Finalizar charla
        </button>
      </div>
    </div>
  );
}

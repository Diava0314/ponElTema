import { useState, useEffect, useRef } from "react";
import { VoiceConfig } from "@/types";

export interface UseSpeechProps {
  config: VoiceConfig;
  onTranscriptComplete: (text: string) => void;
}

export function useSpeech({ config, onTranscriptComplete }: UseSpeechProps) {
  const [isListening, setIsListening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [activeLang, setActiveLang] = useState<"es-ES" | "en-US">(config.lang);

  const recognitionRef = useRef<any>(null);
  const synthesisRef = useRef<SpeechSynthesis | null>(null);
  const onTranscriptCompleteRef = useRef(onTranscriptComplete);
  const silenceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const accumulatedTranscriptRef = useRef<string>("");
  
  // Mutable references to prevent event handlers from closing over stale states
  const isMutedRef = useRef(isMuted);
  const isListeningRef = useRef(isListening);
  const hasFailedOnceRef = useRef(false);

  // Sync mutable references
  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    isListeningRef.current = isListening;
  }, [isListening]);

  useEffect(() => {
    onTranscriptCompleteRef.current = onTranscriptComplete;
  }, [onTranscriptComplete]);

  // Sync language configuration
  useEffect(() => {
    setActiveLang(config.lang);
    if (recognitionRef.current) {
      recognitionRef.current.lang = config.lang;
    }
  }, [config.lang]);

  // Clear timers on unmount
  useEffect(() => {
    return () => {
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current);
      }
    };
  }, []);

  // Initialize Speech Services on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      synthesisRef.current = window.speechSynthesis;

      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        setSpeechSupported(true);
        const rec = new SpeechRecognition();
        
        rec.continuous = true; 
        rec.interimResults = true;
        rec.lang = activeLang;

        rec.onstart = () => {
          setIsListening(true);
        };

        rec.onend = () => {
          // T032: Silently auto-restart listening if it ended unexpectedly and not muted/processing
          if (!isMutedRef.current && isListeningRef.current) {
            try {
              rec.start();
              return; // Keep isListening true
            } catch (e) {
              // Ignore already running error
            }
          }
          setIsListening(false);
        };

        rec.onerror = (event: any) => {
          // T032: Handle 'no-speech' error silently and let onend restart it
          if (event.error === "no-speech") {
            return;
          }
          
          if (event.error !== "aborted") {
            console.error("Speech Recognition Error:", event.error);
          }
          setIsListening(false);
        };

        rec.onresult = (event: any) => {
          // T033: Mute logical bypass (ignore input results if muted, without killing hardware loop)
          if (isMutedRef.current) {
            return;
          }

          let finalTranscriptSegment = "";
          let interimTranscriptSegment = "";
          let maxConfidence = 0;

          for (let i = event.resultIndex; i < event.results.length; ++i) {
            const result = event.results[i];
            const alternative = result[0];
            maxConfidence = Math.max(maxConfidence, alternative.confidence);

            // T028: Filter incidental low-confidence noise
            if (alternative.confidence > 0 && alternative.confidence < 0.45) {
              continue;
            }

            if (result.isFinal) {
              finalTranscriptSegment += alternative.transcript;
            } else {
              interimTranscriptSegment += alternative.transcript;
            }
          }

          if (finalTranscriptSegment.length > 0) {
            accumulatedTranscriptRef.current = (
              accumulatedTranscriptRef.current + " " + finalTranscriptSegment
            ).trim();
          }

          const currentPartialText = (
            accumulatedTranscriptRef.current + " " + interimTranscriptSegment
          ).trim();

          if (currentPartialText.length > 0 && maxConfidence >= 0.45) {
            resetSilenceTimer();
          }
        };

        recognitionRef.current = rec;
      } else {
        console.warn("Web Speech Recognition API is not supported in this browser.");
      }
    }

    return () => {
      cleanupSpeech();
    };
  }, []);

  // Update recognition language dynamically
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = activeLang;
    }
  }, [activeLang]);

  // Silence Timer Debounce handler
  const resetSilenceTimer = () => {
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
    }

    silenceTimerRef.current = setTimeout(() => {
      const finalResult = accumulatedTranscriptRef.current.trim();
      if (finalResult.length > 0) {
        // T033: Abort mic only to allow clean synthesis audio playback
        cleanupSpeech();
        onTranscriptCompleteRef.current(finalResult);
      }
    }, 1500); // 1.5 seconds silence debounce
  };

  // Reset and stop active speech recognition/synthesis
  const cleanupSpeech = () => {
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    
    try {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    } catch (e) {}
    
    try {
      if (synthesisRef.current) {
        synthesisRef.current.cancel();
      }
    } catch (e) {}
    
    setIsListening(false);
  };

  // Start Voice Capture safely
  const startListening = () => {
    if (!speechSupported || isMuted) return;
    
    try {
      cleanupSpeech();
      accumulatedTranscriptRef.current = "";
      
      setTimeout(() => {
        if (recognitionRef.current) {
          recognitionRef.current.lang = activeLang;
          try {
            recognitionRef.current.start();
          } catch (startError) {
            // Manejo silencioso de InvalidStateError si el micrófono ya estaba encendido
          }
        }
      }, 80);
    } catch (e) {
      console.error("Failed to start speech recognition:", e);
    }
  };

  // Stop Voice Capture
  const stopListening = () => {
    if (!speechSupported) return;
    try {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    } catch (e) {}
  };

  // Synthesis Output: Speak text
  const speak = (text: string, callback?: () => void) => {
    if (typeof window !== "undefined") {
      window.speechSynthesis.cancel();
    }

    if (!synthesisRef.current) {
      if (callback) callback();
      return;
    }

    cleanupSpeech();
    hasFailedOnceRef.current = false;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "es-ES";
    utterance.voice = null; // Fuerza a Chrome a usar el motor regional predeterminado en español

    utterance.onstart = () => {
      try {
        if (recognitionRef.current) {
          recognitionRef.current.abort();
        }
      } catch (e) {}
      setIsListening(false);
    };

    utterance.onend = () => {
      if (!isMutedRef.current && speechSupported) {
        try {
          startListening();
        } catch (e) {}
      }
      if (callback) {
        callback();
      }
    };

    utterance.onerror = (e) => {
      console.warn("Speech Synthesis native error:", e);
      if (!isMutedRef.current && speechSupported) {
        try {
          startListening();
        } catch (e) {}
      }
      if (callback) {
        callback();
      }
    };

    synthesisRef.current.speak(utterance);
  };

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    isMutedRef.current = nextMute;
    
    if (nextMute) {
      // Clean synthesis but keep mic loop silent
      if (synthesisRef.current) {
        synthesisRef.current.cancel();
      }
    } else {
      // Re-trigger start to reset accumulation state
      startListening();
    }
  };

  return {
    isListening,
    isMuted,
    speechSupported,
    activeLang,
    setActiveLang,
    startListening,
    stopListening,
    speak,
    toggleMute,
    cleanupSpeech: () => {
      if (typeof window !== "undefined") {
        window.speechSynthesis.cancel();
      }
      cleanupSpeech();
    },
  };
}

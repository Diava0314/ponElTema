"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ScreenState, VoiceConfig, DialogueSession } from "@/types";
import WelcomeScreen from "@/components/WelcomeScreen";
import VoiceConfigScreen from "@/components/VoiceConfigScreen";
import DialogueScreen from "@/components/DialogueScreen";
import SummaryScreen from "@/components/SummaryScreen";
import HistoryScreen from "@/components/HistoryScreen";

export default function Home() {
  const [screen, setScreen] = useState<ScreenState>("WELCOME");
  const [voiceConfig, setVoiceConfig] = useState<VoiceConfig | null>(null);
  const [activeSession, setActiveSession] = useState<DialogueSession | null>(null);
  const [history, setHistory] = useState<DialogueSession[]>([]);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("pon_el_tema_history");
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Error reading localStorage history:", e);
    }
  }, []);

  const handleStart = () => {
    setScreen("CONFIG");
  };

  const handleSelectVoice = (config: VoiceConfig) => {
    setVoiceConfig(config);
    setScreen("DIALOGUE");
  };

  const handleFinishDialogue = (session: DialogueSession) => {
    setActiveSession(session);
    
    // Add to history and persist
    const updatedHistory = [session, ...history];
    setHistory(updatedHistory);
    try {
      localStorage.setItem("pon_el_tema_history", JSON.stringify(updatedHistory));
    } catch (e) {
      console.error("Error writing to localStorage:", e);
    }

    setScreen("SUMMARY");
  };

  const handleContinueToHistory = () => {
    setScreen("HISTORY");
  };

  const handleStartNew = () => {
    setVoiceConfig(null);
    setActiveSession(null);
    setScreen("CONFIG");
  };

  // Screen animation variants
  const animationVariants = {
    initial: { opacity: 0, scale: 0.96 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, scale: 0.96, transition: { duration: 0.25, ease: [0.7, 0, 0.84, 0] } }
  };

  return (
    <div className="w-full flex justify-center items-center py-4 min-h-[500px]">
      <AnimatePresence mode="wait">
        {screen === "WELCOME" && (
          <motion.div
            key="welcome"
            variants={animationVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full flex justify-center"
          >
            <WelcomeScreen onStart={handleStart} />
          </motion.div>
        )}
        
        {screen === "CONFIG" && (
          <motion.div
            key="config"
            variants={animationVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full flex justify-center"
          >
            <VoiceConfigScreen onSelect={handleSelectVoice} />
          </motion.div>
        )}
        
        {screen === "DIALOGUE" && voiceConfig && (
          <motion.div
            key="dialogue"
            variants={animationVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full flex justify-center"
          >
            <DialogueScreen
              voiceConfig={voiceConfig}
              onFinish={handleFinishDialogue}
            />
          </motion.div>
        )}
        
        {screen === "SUMMARY" && activeSession && (
          <motion.div
            key="summary"
            variants={animationVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full flex justify-center"
          >
            <SummaryScreen
              session={activeSession}
              onContinue={handleContinueToHistory}
            />
          </motion.div>
        )}
        
        {screen === "HISTORY" && (
          <motion.div
            key="history"
            variants={animationVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full flex justify-center"
          >
            <HistoryScreen
              onStartNew={handleStartNew}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export interface VoiceConfig {
  gender: 'male' | 'female';
  lang: 'es-ES' | 'en-US';
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: number;
}

export interface DialogueSession {
  id: string;
  date: string;
  voiceConfig: VoiceConfig;
  topic: string;
  messages: Message[];
  summary: string;
}

export type ScreenState = 'WELCOME' | 'CONFIG' | 'DIALOGUE' | 'SUMMARY' | 'HISTORY';

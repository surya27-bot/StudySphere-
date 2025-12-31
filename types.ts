
export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum Language {
  ENGLISH = 'English',
  TAMIL = 'Tamil',
  HINDI = 'Hindi',
  TELUGU = 'Telugu',
  KANNADA = 'Kannada',
  MALAYALAM = 'Malayalam',
  MARATHI = 'Marathi',
  RURAL_DIALECT = 'Common Local Speech'
}

export interface TranslationState {
  original: string;
  translated: string;
  isLoading: boolean;
}

export interface HistoryItem {
  id: string;
  type: 'Summarizer' | 'Translator' | 'Quiz' | 'Tutor' | 'Voice Guru' | 'Magic Slate';
  content: string;
  timestamp: string;
}

export type TabType = 'tutor' | 'voice' | 'translator' | 'studylab' | 'slate' | 'history';

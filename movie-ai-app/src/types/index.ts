export interface MovieResult {
  title: string;
  poster: string | null;
}

export interface Message {
  id: string;
  text: string;
  isBot: boolean;
  movies?: MovieResult[];
  timestamp: Date;
}

export interface ChatHistoryEntry {
  role: 'user' | 'assistant';
  content: string;
}

export interface AdItem {
  icon: string;
  title: string;
  sub: string;
  cta: string;
  gradient: string;
  delay?: number;
}
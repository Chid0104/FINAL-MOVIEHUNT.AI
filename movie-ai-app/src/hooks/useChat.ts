// ─── useChat Hook ─────────────────────────────────────────────────────────────

import { useState } from 'react';
import { supabase } from '../supabase';
import type { User } from '@supabase/supabase-js';
import type { Message, ChatHistoryEntry } from '../types';
import {
  fetchAIResponse,
  extractMovieTitles,
  resolveMoviesWithPosters,
} from '../lib/Api';
import { WELCOME_MESSAGE } from '../constants';

const createId = () => Math.random().toString(36).slice(2);

const WELCOME: Message = {
  id: createId(),
  text: WELCOME_MESSAGE,
  isBot: true,
  timestamp: new Date(),
};

/**
 * Encapsulates all chat state and send logic.
 * Keeps ChatApp purely presentational.
 */
export function useChat(user: User) {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [chatHistory, setChatHistory] = useState<ChatHistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const persistMessage = async (message: string, isBot: boolean) => {
    try {
      await supabase
        .from('chat_history')
        .insert([{ user_id: user.id, message, is_bot: isBot }]);
    } catch (e) {
      // Non-critical: log but don't surface to user
      console.warn('[Supabase] Failed to persist message:', e);
    }
  };

  const sendMessage = async (userText: string) => {
    if (!userText.trim() || isLoading) return;

    setError(null);
    setIsLoading(true);

    const userMessage: Message = {
      id: createId(),
      text: userText,
      isBot: false,
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMessage];
    const updatedHistory: ChatHistoryEntry[] = [
      ...chatHistory,
      { role: 'user', content: userText },
    ];

    setMessages(updatedMessages);
    setChatHistory(updatedHistory);
    await persistMessage(userText, false);

    try {
      const aiText = await fetchAIResponse(updatedHistory);
      const titles = extractMovieTitles(aiText);
      const cleanText = aiText.replace(/\[.*?\]/s, '').trim();

      const botMessage: Message = {
        id: createId(),
        text: cleanText,
        isBot: true,
        timestamp: new Date(),
        movies: titles.length > 0 ? await resolveMoviesWithPosters(titles) : undefined,
      };

      const finalHistory: ChatHistoryEntry[] = [
        ...updatedHistory,
        { role: 'assistant', content: aiText },
      ];

      setMessages([...updatedMessages, botMessage]);
      setChatHistory(finalHistory);
      await persistMessage(aiText, true);

    } catch (err) {
      console.error('[AI Error]', err);
      setError('Something went wrong. Please try again.');
      setMessages([
        ...updatedMessages,
        {
          id: createId(),
          text: "Reel stuck! 🎞️ Something went wrong. Try again!",
          isBot: true,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return { messages, isLoading, error, sendMessage };
}
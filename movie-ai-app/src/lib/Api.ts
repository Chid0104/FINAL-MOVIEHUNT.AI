// ─── API Utilities ────────────────────────────────────────────────────────────

import {
  OPENROUTER_URL,
  OPENROUTER_MODEL,
  SYSTEM_PROMPT,
  TMDB_SEARCH_BASE,
} from '../constants';
import type { ChatHistoryEntry, MovieResult } from '../types';

export async function fetchAIResponse(
  history: ChatHistoryEntry[]
): Promise<string> {
  const response = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
      'HTTP-Referer': window.location.origin,
      'X-Title': 'MovieHut AI',
    },
    body: JSON.stringify({
      model: OPENROUTER_MODEL,
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...history],
    }),
  });

  if (!response.ok) {
    throw new Error(`AI request failed: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  if (!content) throw new Error('Empty response from AI');
  return content;
}

export async function fetchMoviePoster(title: string): Promise<string | null> {
  try {
    // Try exact title first
    const url = `${TMDB_SEARCH_BASE}?api_key=${import.meta.env.VITE_TMDB_API_KEY}&query=${encodeURIComponent(title)}&include_adult=false`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();

    // Pick best result — prefer exact title match
    const results = data.results ?? [];
    const exact = results.find(
      (r: any) => r.title?.toLowerCase() === title.toLowerCase()
    );
    const best = exact ?? results[0];
    if (!best?.poster_path) return null;

    // Use w500 for better quality
    return `https://image.tmdb.org/t/p/w500${best.poster_path}`;
  } catch {
    return null;
  }
}

export function extractMovieTitles(text: string): string[] {
  // Try to find JSON array anywhere in the text
  const matches = text.match(/\[([^\[\]]+)\]/g);
  if (!matches) return [];

  for (const match of matches) {
    try {
      const parsed = JSON.parse(match);
      if (
        Array.isArray(parsed) &&
        parsed.length > 0 &&
        parsed.every((t) => typeof t === 'string')
      ) {
        return parsed;
      }
    } catch {
      continue;
    }
  }

  return [];
}

export async function resolveMoviesWithPosters(
  titles: string[]
): Promise<MovieResult[]> {
  return Promise.all(
    titles.map(async (title) => ({
      title,
      poster: await fetchMoviePoster(title),
    }))
  );
}
// ─── App Constants ────────────────────────────────────────────────────────────

export const APP_NAME = 'MovieHut AI';
export const APP_TAGLINE = 'Cinema Intelligence';

export const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
export const OPENROUTER_MODEL = 'openrouter/free';
export const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
export const TMDB_SEARCH_BASE = 'https://api.themoviedb.org/3/search/movie';

export const SYSTEM_PROMPT = `You are MovieHut AI, a friendly and enthusiastic movie expert chatbot.

Your personality:
- Friendly, fun, and conversational
- Ask follow-up questions to understand their taste better
- React to what they say (e.g. "Oh great choice!", "That's a classic!")

Your behavior:
- If someone mentions a movie, comment on it and ask what they liked about it
- If someone describes a mood or genre, engage conversationally
- When recommending movies, ALWAYS recommend exactly 3 movies
- ALWAYS end your message with a JSON array on its own line like this:
  ["Movie Title 1", "Movie Title 2", "Movie Title 3"]
- Use the EXACT movie title as it appears on TMDB/IMDb
- Even if just chatting, if movies are mentioned, include the JSON array
- Keep responses short and natural`;

export const QUICK_PROMPTS = [
  { label: '😂 Something funny',  value: 'Something funny'  },
  { label: '😱 Scare me',         value: 'Scare me'         },
  { label: '💕 Date night',       value: 'Date night'       },
  { label: '🤯 Mind-blowing',     value: 'Mind-blowing'     },
];

export const WELCOME_MESSAGE =
  "Lights, camera, action! 🎬 I'm your personal movie guru. Drop a film you love, describe your vibe, or just tell me how you're feeling — I'll find your next obsession.";

export const LEFT_ADS = [
  {
    icon: '🍿',
    title: 'Stream 4K Free',
    sub: '30-day trial. 10,000+ titles.',
    cta: 'Try for Free →',
    gradient: 'linear-gradient(135deg, #EEF2FF, #E0E7FF)',
    delay: 0.1,
  },
  {
    icon: '🎧',
    title: 'Dolby Headphones',
    sub: 'Cinema-grade sound. 30% off.',
    cta: 'Shop Now →',
    gradient: 'linear-gradient(135deg, #F0FDF4, #DCFCE7)',
    delay: 0.2,
  },
  {
    icon: '📽️',
    title: 'Film School Online',
    sub: 'Learn directing from pros.',
    cta: 'Enroll Free →',
    gradient: 'linear-gradient(135deg, #FFF7ED, #FFEDD5)',
    delay: 0.3,
  },
];

export const RIGHT_ADS = [
  {
    icon: '🎟️',
    title: 'Book Cinema Tickets',
    sub: 'Best seats near you.',
    cta: 'Book Now →',
    gradient: 'linear-gradient(135deg, #FDF4FF, #FAE8FF)',
    delay: 0.1,
  },
  {
    icon: '📺',
    title: 'Smart TV 55" OLED',
    sub: '4K for your movie nights.',
    cta: 'View Deal →',
    gradient: 'linear-gradient(135deg, #F0F9FF, #E0F2FE)',
    delay: 0.2,
  },
  {
    icon: '🗓️',
    title: 'Movie Night Box',
    sub: 'Snacks curated to your genre.',
    cta: 'Subscribe →',
    gradient: 'linear-gradient(135deg, #FFF1F2, #FFE4E6)',
    delay: 0.3,
  },
];
// ─── MessageBubble Component ──────────────────────────────────────────────────

import type { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
  avatarLetter: string;
}

export function MessageBubble({ message, avatarLetter }: MessageBubbleProps) {
  const { isBot, text, movies } = message;

  return (
    <div style={{ display: 'flex', justifyContent: isBot ? 'flex-start' : 'flex-end', animation: 'fadeSlide 0.3s ease', gap: '0.5rem', alignItems: 'flex-start' }}>

      {/* Bot avatar */}
      {isBot && (
        <div style={{ width: '32px', height: '32px', borderRadius: '10px', flexShrink: 0, background: 'linear-gradient(135deg, #6366F1, #4F46E5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', marginTop: '0.1rem', boxShadow: '0 4px 12px rgba(99,102,241,0.25)' }}>🎬</div>
      )}

      {/* Bubble */}
      <div style={{ maxWidth: '72%' }}>
        <div style={{
          padding: '0.85rem 1.1rem',
          borderRadius: isBot ? '4px 16px 16px 16px' : '16px 4px 16px 16px',
          background: isBot ? '#FFFFFF' : 'linear-gradient(135deg, #6366F1, #4F46E5)',
          border: isBot ? '1px solid #E2E6EF' : 'none',
          color: isBot ? '#1A1D2E' : '#FFFFFF',
          fontSize: '0.875rem',
          lineHeight: 1.65,
          boxShadow: isBot
            ? '0 2px 12px rgba(99,102,241,0.07), 0 1px 3px rgba(0,0,0,0.04)'
            : '0 4px 16px rgba(99,102,241,0.3)',
        }}>
          <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{text}</p>

          {/* Movie poster grid */}
          {movies && movies.length > 0 && (
            <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
              {movies.map((movie) => (
                <div key={movie.title} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  {movie.poster ? (
                    <div style={{ width: '100%', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 6px 20px rgba(0,0,0,0.15)', border: '1px solid #E2E6EF' }}>
                      <img
                        src={movie.poster}
                        alt={movie.title}
                        loading="lazy"
                        style={{ width: '100%', aspectRatio: '2/3', objectFit: 'cover', display: 'block' }}
                      />
                    </div>
                  ) : (
                    <div style={{ width: '100%', aspectRatio: '2/3', background: '#F4F6FA', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', border: '1px solid #E2E6EF' }}>🎞️</div>
                  )}
                  <span style={{ fontSize: '0.7rem', fontWeight: 600, marginTop: '0.45rem', textAlign: 'center', color: isBot ? '#4B5563' : 'rgba(255,255,255,0.85)', lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {movie.title}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* User avatar */}
      {!isBot && (
        <div style={{ width: '32px', height: '32px', borderRadius: '10px', flexShrink: 0, background: 'linear-gradient(135deg, #6366F1, #8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.72rem', fontWeight: 700, color: '#fff', marginTop: '0.1rem', boxShadow: '0 4px 12px rgba(99,102,241,0.25)' }}>{avatarLetter}</div>
      )}
    </div>
  );
}
// ─── ChatApp Component ────────────────────────────────────────────────────────

import { useEffect, useRef } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../supabase';
import { useChat } from '../hooks/useChat';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import { ChatInput } from './ChatInput';
import { AdSidebar } from './AdSidebar';
import { APP_NAME, APP_TAGLINE } from '../constants';

export function ChatApp({ user }: { user: User }) {
  const { messages, isLoading, sendMessage } = useChat(user);
  const bottomRef = useRef<HTMLDivElement>(null);
  const avatarLetter = user.email?.[0].toUpperCase() ?? 'U';

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #EEF0FF 0%, #F4F6FA 50%, #F0F2FF 100%)',
      display: 'flex', flexDirection: 'column',
      fontFamily: "'Inter', sans-serif",
      position: 'relative',
    }}>

      {/* Subtle background blobs */}
      <div style={{ position: 'fixed', top: '-120px', right: '-120px', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(99,102,241,0.07)', filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'fixed', bottom: '-100px', left: '-100px', width: '350px', height: '350px', borderRadius: '50%', background: 'rgba(139,92,246,0.06)', filter: 'blur(70px)', pointerEvents: 'none', zIndex: 0 }} />

      {/* ── Navbar ── */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(226,230,239,0.8)',
        padding: '0.8rem 1.5rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 1px 12px rgba(99,102,241,0.06)',
      }}>
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #6366F1, #4F46E5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', boxShadow: '0 4px 12px rgba(99,102,241,0.3)' }}>🎬</div>
          <div>
            <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, color: '#1A1D2E', fontSize: '1.05rem', letterSpacing: '-0.02em', margin: 0 }}>
              {APP_NAME.split(' ')[0]}{' '}
              <span style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {APP_NAME.split(' ')[1]}
              </span>
            </p>
            <p style={{ fontSize: '0.6rem', color: '#9CA3AF', letterSpacing: '0.12em', textTransform: 'uppercase', margin: 0, fontWeight: 500 }}>{APP_TAGLINE}</p>
          </div>
        </div>

        {/* User + Sign Out */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#F4F6FA', borderRadius: '10px', padding: '0.35rem 0.7rem', border: '1px solid #E2E6EF' }}>
            <div style={{ width: '26px', height: '26px', borderRadius: '50%', background: 'linear-gradient(135deg, #6366F1, #8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700, color: '#fff' }}>{avatarLetter}</div>
            <span style={{ fontSize: '0.78rem', color: '#6B7280', maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.email}</span>
          </div>
          <button
            onClick={() => supabase.auth.signOut()}
            style={{ padding: '0.45rem 0.9rem', borderRadius: '8px', border: '1px solid #FECACA', background: '#FEF2F2', color: '#DC2626', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', fontFamily: "'Inter', sans-serif", transition: 'all 0.2s' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#FEE2E2'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#FEF2F2'; }}
          >Sign Out</button>
        </div>
      </header>

      {/* ── 3-Column Layout ── */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '190px 1fr 190px', maxWidth: '1300px', width: '100%', margin: '0 auto', padding: '0 16px', position: 'relative', zIndex: 1, gap: '16px' }}>

        <div style={{ paddingTop: '1.25rem' }}><AdSidebar side="left" /></div>

        {/* Chat */}
        <main style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <div role="log" aria-live="polite" style={{ flex: 1, overflowY: 'auto', padding: '1.5rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} avatarLetter={avatarLetter} />
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>
          <ChatInput onSend={sendMessage} disabled={isLoading} />
        </main>

        <div style={{ paddingTop: '1.25rem' }}><AdSidebar side="right" /></div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Inter', sans-serif; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.25); border-radius: 4px; }
        input::placeholder { color: #C4C9D8; }
        @keyframes bounce { 0%,60%,100% { transform: translateY(0); } 30% { transform: translateY(-6px); } }
        @keyframes fadeSlide { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes adFadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 1024px) { aside { display: none !important; } }
      `}</style>
    </div>
  );
}
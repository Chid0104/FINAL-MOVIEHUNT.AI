// ─── ChatInput Component ──────────────────────────────────────────────────────

import { useState } from 'react';
import { QUICK_PROMPTS } from '../constants';

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [input, setInput] = useState('');
  const canSend = !disabled && input.trim().length > 0;

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setInput('');
  };

  return (
    <div style={{ position: 'sticky', bottom: 0, paddingBottom: '1.5rem', paddingTop: '0.75rem', background: 'linear-gradient(to top, #F4F6FA 65%, transparent)' }}>

      {/* Quick prompt chips */}
      <div style={{ display: 'flex', gap: '0.45rem', marginBottom: '0.65rem', flexWrap: 'wrap' }}>
        {QUICK_PROMPTS.map(({ label, value }) => (
          <button key={value} onClick={() => setInput(value)} style={{ padding: '0.3rem 0.75rem', borderRadius: '20px', border: '1px solid #E2E6EF', background: '#FFFFFF', color: '#6B7280', fontSize: '0.72rem', fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s', fontFamily: "'Inter', sans-serif", boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#6366F1'; e.currentTarget.style.color = '#6366F1'; e.currentTarget.style.background = '#EEF2FF'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#E2E6EF'; e.currentTarget.style.color = '#6B7280'; e.currentTarget.style.background = '#FFFFFF'; }}
          >{label}</button>
        ))}
      </div>

      {/* Input row */}
      <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', background: '#FFFFFF', border: '1.5px solid #E2E6EF', borderRadius: '14px', padding: '0.45rem 0.45rem 0.45rem 1.1rem', boxShadow: '0 2px 16px rgba(99,102,241,0.08), 0 1px 4px rgba(0,0,0,0.04)', transition: 'border-color 0.2s' }}
        onFocus={() => { }} >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
          placeholder="What movie are you in the mood for?"
          disabled={disabled}
          style={{ flex: 1, background: 'none', border: 'none', outline: 'none', color: '#1A1D2E', fontSize: '0.875rem', padding: '0.45rem 0', fontFamily: "'Inter', sans-serif" }}
        />
        <button
          onClick={handleSend}
          disabled={!canSend}
          style={{ width: '40px', height: '40px', borderRadius: '10px', border: 'none', background: canSend ? 'linear-gradient(135deg, #6366F1, #4F46E5)' : '#E2E6EF', color: canSend ? '#fff' : '#9CA3AF', fontSize: '1rem', cursor: canSend ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: canSend ? '0 4px 12px rgba(99,102,241,0.35)' : 'none', transition: 'all 0.2s' }}
        >↑</button>
      </div>
    </div>
  );
}
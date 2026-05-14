// ─── AdCard Component ─────────────────────────────────────────────────────────

import { useState } from 'react';
import type { AdItem } from '../types';

export function AdCard({ icon, title, sub, cta, gradient, delay = 0 }: AdItem) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="complementary"
      aria-label={`Advertisement: ${title}`}
      style={{
        background: hovered ? '#FAFBFF' : '#FFFFFF',
        border: `1px solid ${hovered ? '#C7D2FE' : '#E2E6EF'}`,
        borderRadius: '14px',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.22s',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 8px 24px rgba(99,102,241,0.15)'
          : '0 2px 8px rgba(0,0,0,0.05)',
        animation: `adFadeIn 0.5s ease ${delay}s both`,
      }}
    >
      {/* Sponsored tag */}
      <div style={{ padding: '6px 10px 0', fontSize: '8.5px', letterSpacing: '1.5px', color: '#9CA3AF', textTransform: 'uppercase', fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>
        Sponsored
      </div>

      {/* Content */}
      <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '5px' }}>
        {/* Gradient icon bg */}
        <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: '2px' }}>
          {icon}
        </div>
        <p style={{ fontSize: '12.5px', fontWeight: 700, color: '#1A1D2E', lineHeight: 1.3, margin: 0, fontFamily: "'Inter', sans-serif" }}>{title}</p>
        <p style={{ fontSize: '10.5px', color: '#9CA3AF', lineHeight: 1.5, margin: 0, fontFamily: "'Inter', sans-serif" }}>{sub}</p>
      </div>

      {/* CTA */}
      <div style={{ padding: '0 10px 12px' }}>
        <div style={{
          background: hovered
            ? 'linear-gradient(135deg, #6366F1, #4F46E5)'
            : '#EEF2FF',
          color: hovered ? '#fff' : '#6366F1',
          textAlign: 'center',
          padding: '6px 0',
          borderRadius: '8px',
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.2px',
          transition: 'all 0.22s',
          fontFamily: "'Inter', sans-serif",
          border: hovered ? 'none' : '1px solid #C7D2FE',
        }}>{cta}</div>
      </div>
    </div>
  );
}
// ─── TypingIndicator Component ────────────────────────────────────────────────

export function TypingIndicator() {
  return (
    <div role="status" aria-label="MovieHut AI is typing" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: 'linear-gradient(135deg, #6366F1, #4F46E5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', boxShadow: '0 4px 12px rgba(99,102,241,0.25)' }}>🎬</div>
      <div style={{ background: '#FFFFFF', border: '1px solid #E2E6EF', borderRadius: '4px 16px 16px 16px', padding: '0.85rem 1.1rem', display: 'flex', gap: '5px', alignItems: 'center', boxShadow: '0 2px 12px rgba(99,102,241,0.07)' }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#6366F1', animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`, opacity: 0.7 }} />
        ))}
      </div>
    </div>
  );
}
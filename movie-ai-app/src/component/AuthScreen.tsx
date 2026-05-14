// ─── AuthScreen Component ─────────────────────────────────────────────────────

import { useState } from 'react';
import { supabase } from '../supabase';

const C = {
  bg: '#F0F2FF',
  card: '#FFFFFF',
  input: '#F8F9FC',
  border: '#E2E6EF',
  focus: '#6366F1',
  text: '#1A1D2E',
  sub: '#6B7280',
  muted: '#9CA3AF',
  accent: '#6366F1',
  accentDark: '#4F46E5',
  accentLight: '#EEF2FF',
};

const S = {
  bg: { minHeight: '100vh', background: 'linear-gradient(145deg, #EEF0FF 0%, #F4F6FA 55%, #F0F2FF 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', fontFamily: "'Inter', sans-serif", position: 'relative', overflow: 'hidden' } as React.CSSProperties,
  card: { background: C.card, border: `1px solid ${C.border}`, borderRadius: '20px', padding: '2.25rem', boxShadow: '0 4px 32px rgba(99,102,241,0.10), 0 1px 4px rgba(0,0,0,0.05)' } as React.CSSProperties,
  input: { width: '100%', padding: '0.75rem 1rem', borderRadius: '10px', background: C.input, border: `1.5px solid ${C.border}`, color: C.text, fontSize: '0.9rem', outline: 'none', fontFamily: "'Inter', sans-serif", boxSizing: 'border-box', transition: 'border-color 0.2s, box-shadow 0.2s' } as React.CSSProperties,
  label: { fontSize: '0.72rem', fontWeight: 600, color: C.sub, display: 'block', marginBottom: '0.4rem', letterSpacing: '0.07em', textTransform: 'uppercase' } as React.CSSProperties,
  primaryBtn: (disabled: boolean): React.CSSProperties => ({ width: '100%', padding: '0.8rem', borderRadius: '10px', border: 'none', background: disabled ? '#A5B4FC' : `linear-gradient(135deg, ${C.accent}, ${C.accentDark})`, color: '#fff', fontSize: '0.9rem', fontWeight: 600, cursor: disabled ? 'not-allowed' : 'pointer', fontFamily: "'Inter', sans-serif", boxShadow: disabled ? 'none' : '0 4px 14px rgba(99,102,241,0.35)', transition: 'all 0.2s', marginTop: '0.5rem' }),
  outlineBtn: { width: '100%', padding: '0.8rem', borderRadius: '10px', border: `1.5px solid ${C.accent}`, background: C.accentLight, color: C.accent, fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', fontFamily: "'Inter', sans-serif", transition: 'all 0.2s' } as React.CSSProperties,
  errorBox: { background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '8px', padding: '0.6rem 1rem', color: '#DC2626', fontSize: '0.8rem', textAlign: 'center' } as React.CSSProperties,
  successBox: { background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '8px', padding: '0.6rem 1rem', color: '#16A34A', fontSize: '0.8rem', textAlign: 'center' } as React.CSSProperties,
  linkBtn: { background: 'none', border: 'none', color: C.accent, cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem', fontFamily: "'Inter', sans-serif", textDecoration: 'underline', textUnderlineOffset: '2px' } as React.CSSProperties,
  backBtn: { background: 'none', border: 'none', color: C.muted, cursor: 'pointer', fontSize: '0.78rem', fontFamily: "'Inter', sans-serif", display: 'flex', alignItems: 'center', gap: '0.3rem', margin: '0 auto' } as React.CSSProperties,
  divider: { display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '1.25rem 0' },
  fonts: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@700;800&display=swap'); * { box-sizing: border-box; } input::placeholder { color: #C4C9D8; }`,
};

function Blobs() {
  return (
    <>
      <div style={{ position: 'fixed', top: '-100px', right: '-100px', width: '350px', height: '350px', borderRadius: '50%', background: 'rgba(99,102,241,0.09)', filter: 'blur(70px)', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'fixed', bottom: '-80px', left: '-80px', width: '280px', height: '280px', borderRadius: '50%', background: 'rgba(139,92,246,0.07)', filter: 'blur(60px)', pointerEvents: 'none', zIndex: 0 }} />
    </>
  );
}

function Logo() {
  return (
    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
      <div style={{ width: '62px', height: '62px', borderRadius: '16px', background: `linear-gradient(135deg, ${C.accent}, ${C.accentDark})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.7rem', margin: '0 auto 0.9rem', boxShadow: '0 8px 24px rgba(99,102,241,0.3)' }}>🎬</div>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: C.text, letterSpacing: '-0.04em', margin: '0 0 0.25rem', fontFamily: "'Playfair Display', serif" }}>
        MovieHut{' '}
        <span style={{ background: `linear-gradient(135deg, ${C.accent}, #8B5CF6)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>AI</span>
      </h1>
      <p style={{ color: C.muted, fontSize: '0.75rem', margin: 0, letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 500 }}>Your Cinematic Companion</p>
    </div>
  );
}

function AuthInput({ label, type, value, placeholder, onChange, onEnter }: { label: string; type: 'email' | 'password'; value: string; placeholder: string; onChange: (v: string) => void; onEnter: () => void }) {
  return (
    <div>
      <label style={S.label}>{label}</label>
      <input type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && onEnter()} style={S.input}
        onFocus={(e) => { e.target.style.borderColor = C.focus; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.12)'; }}
        onBlur={(e) => { e.target.style.borderColor = C.border; e.target.style.boxShadow = 'none'; }}
      />
    </div>
  );
}

function Divider() {
  return (
    <div style={S.divider}>
      <div style={{ flex: 1, height: '1px', background: C.border }} />
      <span style={{ color: C.muted, fontSize: '0.75rem' }}>or</span>
      <div style={{ flex: 1, height: '1px', background: C.border }} />
    </div>
  );
}

// ─── Landing ──────────────────────────────────────────────────────────────────

function LandingScreen({ onSignIn, onSignUp }: { onSignIn: () => void; onSignUp: () => void }) {
  return (
    <div style={S.bg}>
      <Blobs />
      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '400px' }}>
        <Logo />
        <div style={S.card}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '1.4rem' }}>
            {['🤖 AI Powered', '🎞️ Movie Posters', '💬 Smart Chat'].map((f) => (
              <span key={f} style={{ padding: '0.28rem 0.7rem', borderRadius: '20px', background: C.accentLight, color: C.accent, fontSize: '0.7rem', fontWeight: 600, border: '1px solid #C7D2FE' }}>{f}</span>
            ))}
          </div>
          <p style={{ color: C.sub, fontSize: '0.875rem', textAlign: 'center', lineHeight: 1.7, marginBottom: '1.5rem' }}>
            Discover your next favorite film with personalized, AI-powered movie recommendations.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button onClick={onSignIn} style={S.primaryBtn(false)}>→ Sign In to Your Account</button>
            <button onClick={onSignUp} style={S.outlineBtn}>✦ Create a Free Account</button>
          </div>
        </div>
        <p style={{ textAlign: 'center', color: C.muted, fontSize: '0.7rem', marginTop: '1.25rem' }}>Powered by OpenRouter & TMDB</p>
      </div>
      <style>{S.fonts}</style>
    </div>
  );
}

// ─── Sign In ──────────────────────────────────────────────────────────────────

function SignInScreen({ onBack, onGoSignUp }: { onBack: () => void; onGoSignUp: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    setError(''); setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    } catch (err: any) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div style={S.bg}>
      <Blobs />
      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '400px' }}>
        <Logo />
        <div style={S.card}>
          <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
            <h2 style={{ color: C.text, fontWeight: 700, fontSize: '1.2rem', margin: '0 0 0.3rem' }}>Welcome back 👋</h2>
            <p style={{ color: C.muted, fontSize: '0.82rem', margin: 0 }}>Sign in to continue to MovieHut AI</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <AuthInput label="Email Address" type="email" value={email} placeholder="you@email.com" onChange={setEmail} onEnter={handle} />
            <AuthInput label="Password" type="password" value={password} placeholder="••••••••" onChange={setPassword} onEnter={handle} />
            {error && <div style={S.errorBox}>⚠ {error}</div>}
            <button onClick={handle} disabled={loading} style={S.primaryBtn(loading)}>{loading ? 'Signing in...' : '→ Sign In'}</button>
          </div>
          <Divider />
          <p style={{ textAlign: 'center', color: C.sub, fontSize: '0.82rem', margin: 0 }}>
            Don't have an account?{' '}<button onClick={onGoSignUp} style={S.linkBtn}>Create one free</button>
          </p>
        </div>
        <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          <button onClick={onBack} style={S.backBtn}>← Back to Home</button>
        </p>
      </div>
      <style>{S.fonts}</style>
    </div>
  );
}

// ─── Sign Up ──────────────────────────────────────────────────────────────────

function SignUpScreen({ onBack, onGoSignIn }: { onBack: () => void; onGoSignIn: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setError(''); setMessage(''); setLoading(true);
    try {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;
      setMessage('Account created! Redirecting to sign in...');
      setTimeout(() => onGoSignIn(), 2000);
    } catch (err: any) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div style={S.bg}>
      <Blobs />
      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '400px' }}>
        <Logo />
        <div style={S.card}>
          <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
            <h2 style={{ color: C.text, fontWeight: 700, fontSize: '1.2rem', margin: '0 0 0.3rem' }}>Create your account ✦</h2>
            <p style={{ color: C.muted, fontSize: '0.82rem', margin: 0 }}>Join MovieHut AI and discover films you'll love</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <AuthInput label="Email Address" type="email" value={email} placeholder="you@email.com" onChange={setEmail} onEnter={handle} />
            <AuthInput label="Password" type="password" value={password} placeholder="Minimum 6 characters" onChange={setPassword} onEnter={handle} />
            {error && <div style={S.errorBox}>⚠ {error}</div>}
            {message && <div style={S.successBox}>✓ {message}</div>}
            <button onClick={handle} disabled={loading} style={S.primaryBtn(loading)}>{loading ? 'Creating account...' : '✦ Create Account'}</button>
          </div>
          <Divider />
          <p style={{ textAlign: 'center', color: C.sub, fontSize: '0.82rem', margin: 0 }}>
            Already have an account?{' '}<button onClick={onGoSignIn} style={S.linkBtn}>Sign in here</button>
          </p>
        </div>
        <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          <button onClick={onBack} style={S.backBtn}>← Back to Home</button>
        </p>
      </div>
      <style>{S.fonts}</style>
    </div>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────

type Screen = 'landing' | 'signin' | 'signup';

export function AuthScreen() {
  const [screen, setScreen] = useState<Screen>('landing');
  if (screen === 'signin') return <SignInScreen onBack={() => setScreen('landing')} onGoSignUp={() => setScreen('signup')} />;
  if (screen === 'signup') return <SignUpScreen onBack={() => setScreen('landing')} onGoSignIn={() => setScreen('signin')} />;
  return <LandingScreen onSignIn={() => setScreen('signin')} onSignUp={() => setScreen('signup')} />;
}
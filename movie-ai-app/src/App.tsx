// ─── App.tsx — Root Entry Point ───────────────────────────────────────────────

import { useState, useEffect } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from './supabase';
import { AuthScreen } from './component/AuthScreen';
import { ChatApp } from './component/ChatApp';

function LoadingScreen() {
  return (
    <div role="status" aria-label="Loading MovieHut AI" style={{
      minHeight: '100vh', background: '#080810',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🎬</div>
        <p style={{ color: '#7c3aed', fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Loading MovieHut…
        </p>
      </div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600&display=swap');
        body { font-family: 'DM Sans', sans-serif; margin: 0; }
      `}</style>
    </div>
  );
}
export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) return <LoadingScreen />;
  return user ? <ChatApp user={user} /> : <AuthScreen />;
}
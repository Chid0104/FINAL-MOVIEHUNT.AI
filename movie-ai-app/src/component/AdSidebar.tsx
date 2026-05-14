// ─── AdSidebar Component ──────────────────────────────────────────────────────

import { AdCard } from './AdCard';
import { LEFT_ADS, RIGHT_ADS } from '../constants';

export function AdSidebar({ side }: { side: 'left' | 'right' }) {
  const ads = side === 'left' ? LEFT_ADS : RIGHT_ADS;

  return (
    <aside aria-label={`${side} advertisement sidebar`} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <p style={{ fontSize: '8.5px', letterSpacing: '2px', color: '#C4C9D8', textTransform: 'uppercase', textAlign: 'center', margin: '0 0 2px', fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>
        Advertisement
      </p>

      {ads.map((ad) => <AdCard key={ad.title} {...ad} />)}

      {/* Placeholder slot */}
      <div style={{ background: '#FAFBFF', border: '1.5px dashed #E2E6EF', borderRadius: '12px', height: '110px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '5px' }}>
        <span style={{ fontSize: '18px', opacity: 0.4 }}>🎬</span>
        <span style={{ fontSize: '9.5px', color: '#C4C9D8', textAlign: 'center', lineHeight: 1.4, fontFamily: "'Inter', sans-serif" }}>Your ad here</span>
      </div>
    </aside>
  );
}
import React, { useEffect, useState } from 'react';
import { IOSDevice } from './ios-frame';

// Wraps content in an iPhone frame on desktop, full-screen on mobile.
export default function PhoneShell({ children }) {
  const [mode, setMode] = useState('desktop'); // 'desktop' | 'mobile'

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // Use phone-only when narrow OR very short for desktop frame to fit
      setMode(w < 480 ? 'mobile' : 'desktop');
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  if (mode === 'mobile') {
    return (
      <div style={{
        width: '100vw', height: '100vh', overflow: 'hidden',
        position: 'fixed', inset: 0, background: '#fff',
      }}>
        {children}
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh', width: '100%',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px',
      background: `
        radial-gradient(circle at 18% 8%, #fec1b633 0, transparent 38%),
        radial-gradient(circle at 88% 22%, #9391bc24 0, transparent 36%),
        radial-gradient(circle at 50% 100%, #7abcc41a 0, transparent 42%),
        #fdf8f3`,
    }}>
      {/* Side panel — hidden on small screens */}
      <div style={{
        maxWidth: 320, marginRight: 32, color: '#3a2a3a',
        fontFamily: '"Nunito", system-ui, sans-serif',
      }} className="bestty-blurb">
        <div style={{
          padding: '5px 12px', borderRadius: 999, background: '#fff',
          border: '1px solid rgba(58,42,58,0.08)', display: 'inline-block',
          fontSize: 11, fontWeight: 800, color: '#df678f', letterSpacing: '0.05em',
        }}>BESTTY · MULTILINGUAL · NEXT.JS</div>
        <h1 style={{
          fontFamily: '"Fraunces", Georgia, serif', fontWeight: 600,
          fontSize: 32, letterSpacing: '-0.02em', lineHeight: 1.15, margin: '14px 0 10px',
        }}>Your study buddy.<br/>Four languages at once.</h1>
        <p style={{ color: '#8a7c8a', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
          A mobile-first PWA prototype running in Next.js. Open this URL on your phone
          for the full-screen experience, or browse on desktop in the iPhone shell.
        </p>
        <div style={{ marginTop: 20, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {['10 SCREENS', '4 LANGUAGES', 'AI TUTOR', 'GAMIFIED'].map(t => (
            <span key={t} style={{
              padding: '4px 10px', borderRadius: 999, background: '#fff',
              border: '1px solid rgba(58,42,58,0.08)',
              fontSize: 10, fontWeight: 800, color: '#9391bc', letterSpacing: '0.05em',
            }}>{t}</span>
          ))}
        </div>
      </div>

      <IOSDevice width={390} height={780}>
        {children}
      </IOSDevice>

      <style jsx>{`
        @media (max-width: 900px) {
          .bestty-blurb { display: none; }
        }
      `}</style>
    </div>
  );
}

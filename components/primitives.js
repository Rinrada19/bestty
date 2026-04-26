import React from 'react';
// Shared UI primitives for Polly screens

const Ic = {
  home: (c='currentColor') => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 11l9-7 9 7v9a2 2 0 01-2 2h-4v-7h-6v7H5a2 2 0 01-2-2v-9z" stroke={c} strokeWidth="1.8" strokeLinejoin="round"/></svg>,
  book: (c='currentColor') => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 5a2 2 0 012-2h12a2 2 0 012 2v15l-4-2-4 2-4-2-4 2V5z" stroke={c} strokeWidth="1.8" strokeLinejoin="round"/></svg>,
  game: (c='currentColor') => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="7" width="18" height="12" rx="4" stroke={c} strokeWidth="1.8"/><circle cx="9" cy="13" r="1.5" fill={c}/><circle cx="15" cy="13" r="1.5" fill={c}/></svg>,
  chat: (c='currentColor') => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 6a2 2 0 012-2h12a2 2 0 012 2v9a2 2 0 01-2 2H10l-4 4v-4H6a2 2 0 01-2-2V6z" stroke={c} strokeWidth="1.8" strokeLinejoin="round"/></svg>,
  user: (c='currentColor') => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="9" r="4" stroke={c} strokeWidth="1.8"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7" stroke={c} strokeWidth="1.8" strokeLinecap="round"/></svg>,
  flame: (c='#df678f') => <svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 2c1 4 5 5 5 10a5 5 0 11-10 0c0-2 1-3 1-5 2 1 3 2 4 0-1-2 0-4 0-5z" fill={c}/></svg>,
  star: (c='#df678f') => <svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 2l3 7 7 .5-5.5 4.5L18 21l-6-3.5L6 21l1.5-7L2 9.5 9 9z" fill={c}/></svg>,
  heart: (c='#df678f') => <svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 21s-7-4.5-9-9c-1.5-3.5 1-7 4.5-7 2 0 3.5 1 4.5 2.5C13 6 14.5 5 16.5 5 20 5 22.5 8.5 21 12c-2 4.5-9 9-9 9z" fill={c}/></svg>,
  back: (c='currentColor') => <svg width="24" height="24" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" stroke={c} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  close: (c='currentColor') => <svg width="22" height="22" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke={c} strokeWidth="2" strokeLinecap="round"/></svg>,
  speak: (c='currentColor') => <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M11 5L6 9H3v6h3l5 4V5z" fill={c}/><path d="M16 8a5 5 0 010 8M19 5a9 9 0 010 14" stroke={c} strokeWidth="1.8" strokeLinecap="round" fill="none"/></svg>,
  mic: (c='currentColor') => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="9" y="3" width="6" height="12" rx="3" stroke={c} strokeWidth="1.8"/><path d="M5 11a7 7 0 0014 0M12 18v3" stroke={c} strokeWidth="1.8" strokeLinecap="round"/></svg>,
  send: (c='#fff') => <svg width="20" height="20" viewBox="0 0 24 24"><path d="M3 11l18-8-7 18-2-8-9-2z" fill={c}/></svg>,
  check: (c='#fff') => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5 9-11" stroke={c} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  lock: (c='currentColor') => <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="5" y="11" width="14" height="10" rx="2" stroke={c} strokeWidth="1.8"/><path d="M8 11V8a4 4 0 018 0v3" stroke={c} strokeWidth="1.8"/></svg>,
  play: (c='currentColor') => <svg width="14" height="14" viewBox="0 0 24 24"><path d="M7 5l12 7-12 7V5z" fill={c}/></svg>,
  trophy: (c='#df678f') => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M7 4h10v5a5 5 0 11-10 0V4z" fill={c}/><path d="M5 6H3v2a3 3 0 003 3M19 6h2v2a3 3 0 01-3 3M9 19h6M12 14v5" stroke={c} strokeWidth="1.6" fill="none" strokeLinecap="round"/></svg>,
  sparkle: (c='#df678f') => <svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 2l1.5 6.5L20 10l-6.5 1.5L12 18l-1.5-6.5L4 10l6.5-1.5z" fill={c}/></svg>,
  gear: (c='currentColor') => <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke={c} strokeWidth="1.8"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" stroke={c} strokeWidth="1.8" strokeLinecap="round"/></svg>,
  bell: (c='currentColor') => <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15L6 16zM10 20a2 2 0 004 0" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  globe: (c='currentColor') => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.8"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" stroke={c} strokeWidth="1.5" fill="none"/></svg>,
};

// Bottom tab bar (5 tabs)
function PollyTabBar({ active, onChange, T }) {
  const tabs = [
    { key: 'home', label: 'Home', icon: Ic.home },
    { key: 'learn', label: 'Lessons', icon: Ic.book },
    { key: 'game', label: 'Quests', icon: Ic.game },
    { key: 'chat', label: 'Bestty', icon: Ic.chat },
    { key: 'me', label: 'Profile', icon: Ic.user },
  ];
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      paddingBottom: 28, paddingTop: 8, paddingLeft: 8, paddingRight: 8,
      background: 'rgba(255,255,255,0.92)',
      backdropFilter: 'blur(20px)',
      borderTop: `1px solid ${T.border}`,
      display: 'flex', justifyContent: 'space-around',
      zIndex: 30,
    }}>
      {tabs.map(t => {
        const on = t.key === active;
        return (
          <button key={t.key} onClick={() => onChange(t.key)} style={{
            background: 'none', border: 'none', padding: '6px 10px',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 2, color: on ? T.rose : T.muted, cursor: 'pointer',
            fontFamily: T.fontText,
          }}>
            {t.icon(on ? T.rose : T.muted)}
            <span style={{ fontSize: 10, fontWeight: 700 }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// Top header inside the screen
function PollyHeader({ T, title, left, right, sub }) {
  return (
    <div style={{
      paddingTop: 56, paddingLeft: 20, paddingRight: 20, paddingBottom: 12,
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      {left}
      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily: T.fontDisplay, fontSize: 22, fontWeight: 600,
          color: T.ink, letterSpacing: '-0.01em',
        }}>{title}</div>
        {sub && <div style={{ fontSize: 12, color: T.muted, marginTop: 2 }}>{sub}</div>}
      </div>
      {right}
    </div>
  );
}

// Soft pill
function Pill({ children, bg = '#fff', color = '#3a2a3a', size = 'md', style = {} }) {
  const pad = size === 'sm' ? '4px 10px' : '6px 14px';
  const fs = size === 'sm' ? 11 : 13;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: pad, borderRadius: 999, background: bg, color,
      fontSize: fs, fontWeight: 700, ...style,
    }}>{children}</span>
  );
}

// XP / Streak strip
function StatStrip({ T, xp, streak, gems }) {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <Pill bg={T.cream} color={T.ink} style={{ gap: 6 }}>{Ic.flame()} {streak}</Pill>
      <Pill bg="#fff4d9" color={T.ink} style={{ gap: 6 }}>{Ic.star('#e6a93b')} {xp}</Pill>
      <Pill bg="#e6f3f5" color={T.ink} style={{ gap: 6 }}>{Ic.heart(T.mint)} {gems}</Pill>
    </div>
  );
}

// Generic card
function Card({ children, style = {}, T, padded = true }) {
  return (
    <div style={{
      background: T.surface, borderRadius: 22,
      padding: padded ? 16 : 0,
      border: `1px solid ${T.border}`,
      boxShadow: '0 4px 14px rgba(58,42,58,0.04)',
      ...style,
    }}>{children}</div>
  );
}

// Big primary button
function PrimaryBtn({ children, onClick, T, color, full = true, style = {}, disabled }) {
  const c = color || T.rose;
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width: full ? '100%' : 'auto',
      padding: '14px 22px', borderRadius: 18,
      background: disabled ? '#dcd5d8' : c, color: '#fff',
      fontFamily: T.fontText, fontSize: 16, fontWeight: 800,
      border: 'none', cursor: disabled ? 'default' : 'pointer',
      boxShadow: disabled ? 'none' : `0 4px 0 ${shade(c, -0.18)}, 0 8px 16px rgba(223,103,143,0.25)`,
      letterSpacing: '0.01em',
      ...style,
    }}>{children}</button>
  );
}

// Outline / soft button
function SoftBtn({ children, onClick, T, color, style = {}, full = false }) {
  const c = color || T.lilac;
  return (
    <button onClick={onClick} style={{
      width: full ? '100%' : 'auto',
      padding: '10px 16px', borderRadius: 14,
      background: '#fff', color: c, border: `1.5px solid ${c}`,
      fontFamily: T.fontText, fontSize: 14, fontWeight: 700,
      cursor: 'pointer', ...style,
    }}>{children}</button>
  );
}

// shade helper
function shade(hex, amount) {
  const h = hex.replace('#','');
  const r = parseInt(h.slice(0,2),16), g = parseInt(h.slice(2,4),16), b = parseInt(h.slice(4,6),16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(v + 255*amount)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}

// Lang chip
function LangChip({ code, T, active = true, onClick, size = 'md' }) {
  const c = T.langColors[code] || T.lilac;
  const pad = size === 'sm' ? '3px 8px' : '5px 12px';
  const fs = size === 'sm' ? 10 : 12;
  return (
    <button onClick={onClick} style={{
      padding: pad, borderRadius: 999,
      background: active ? c : 'transparent',
      color: active ? '#fff' : c,
      border: `1.5px solid ${c}`,
      fontFamily: T.fontText, fontSize: fs, fontWeight: 800,
      letterSpacing: '0.05em', cursor: 'pointer',
    }}>{code}</button>
  );
}

// Progress bar
function Bar({ value, T, color, height = 8, bg }) {
  return (
    <div style={{
      height, borderRadius: height, overflow: 'hidden',
      background: bg || T.cream, width: '100%',
    }}>
      <div style={{
        height: '100%', width: `${Math.max(2, value*100)}%`,
        background: color || T.rose, borderRadius: height,
        transition: 'width 0.4s ease',
      }} />
    </div>
  );
}

// Decorative dotted stripe placeholder (no fake illustrations)
function StripePlaceholder({ label, color = '#df678f', T, height = 100, style = {} }) {
  return (
    <div style={{
      height, borderRadius: 18, position: 'relative', overflow: 'hidden',
      background: `repeating-linear-gradient(135deg, ${color}1a 0 8px, ${color}0d 8px 16px)`,
      border: `1px dashed ${color}40`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      ...style,
    }}>
      <span style={{
        fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
        fontSize: 10, color: shade(color, -0.15), letterSpacing: '0.1em',
        textTransform: 'uppercase',
      }}>{label}</span>
    </div>
  );
}

export { Ic, PollyTabBar, PollyHeader, Pill, StatStrip, Card, PrimaryBtn, SoftBtn, LangChip, Bar, StripePlaceholder, shade };
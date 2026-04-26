import React from 'react';
// Bestty — cute round creature mascot (chibi blob-fox-cat hybrid).
// Big eyes, blue hat, pastel palette. All SVG primitives.
// Props: size, mood ('happy' | 'wave' | 'point' | 'cheer' | 'speak' | 'think' | 'tease' | 'sleep' | 'study' | 'headphones'),
//        accent (body color), hat (hat color)

function Mascot({
  size = 96,
  mood = 'happy',
  accent = '#fec1b6',     // body / fur
  hat = '#7abcc4',        // blue hat (per spec)
  belly = '#fff8f0',
  cheeks = '#f3a6ba',
}) {
  const lineDark = '#2a1f2c';
  const ear = shade(accent, -0.06);
  const isSleep = mood === 'sleep';
  const isCheer = mood === 'cheer';
  const isSpeak = mood === 'speak';
  const isThink = mood === 'think';
  const isTease = mood === 'tease';
  const isWave  = mood === 'wave';
  const isPoint = mood === 'point';
  const isStudy = mood === 'study';
  const isHP    = mood === 'headphones';

  // ── Eyes ──
  const eyes = isSleep ? (
    <g stroke={lineDark} strokeWidth="2" fill="none" strokeLinecap="round">
      <path d="M35 52 Q40 48 45 52"/>
      <path d="M55 52 Q60 48 65 52"/>
    </g>
  ) : isTease ? (
    <g>
      {/* one wink */}
      <path d="M35 52 Q40 48 45 52" stroke={lineDark} strokeWidth="2" fill="none" strokeLinecap="round"/>
      <ellipse cx="60" cy="52" rx="4" ry="5" fill="#fff"/>
      <ellipse cx="60" cy="53" rx="3" ry="4" fill={lineDark}/>
      <circle cx="61.5" cy="51.5" r="1.2" fill="#fff"/>
      <circle cx="58.5" cy="54.5" r="0.6" fill="#fff"/>
    </g>
  ) : (
    <g>
      {/* big sparkly eyes */}
      <ellipse cx="40" cy="52" rx="4.5" ry="5.5" fill="#fff"/>
      <ellipse cx="60" cy="52" rx="4.5" ry="5.5" fill="#fff"/>
      <ellipse cx="40" cy="53" rx="3.4" ry="4.4" fill={lineDark}/>
      <ellipse cx="60" cy="53" rx="3.4" ry="4.4" fill={lineDark}/>
      {/* purple iris glow */}
      <ellipse cx="40" cy="54" rx="2.4" ry="3" fill="#5a4d76" opacity="0.55"/>
      <ellipse cx="60" cy="54" rx="2.4" ry="3" fill="#5a4d76" opacity="0.55"/>
      {/* highlights */}
      <circle cx="41.6" cy="51" r="1.3" fill="#fff"/>
      <circle cx="61.6" cy="51" r="1.3" fill="#fff"/>
      <circle cx="38.5" cy="55" r="0.7" fill="#fff"/>
      <circle cx="58.5" cy="55" r="0.7" fill="#fff"/>
    </g>
  );

  // ── Mouth ──
  const mouth = isCheer ? (
    <path d="M44 64 Q50 71 56 64" stroke={lineDark} strokeWidth="1.8" fill="#df678f" strokeLinecap="round"/>
  ) : isSpeak ? (
    <ellipse cx="50" cy="64" rx="2.6" ry="2.2" fill="#a44d6d"/>
  ) : isThink ? (
    <path d="M46 64 L54 64" stroke={lineDark} strokeWidth="1.6" strokeLinecap="round"/>
  ) : isTease ? (
    <path d="M44 64 Q50 67 54 63 Q53 65 50 65" stroke={lineDark} strokeWidth="1.6" fill="#df678f"/>
  ) : (
    <path d="M45 63 Q50 67 55 63" stroke={lineDark} strokeWidth="1.7" fill="none" strokeLinecap="round"/>
  );

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: 'block', overflow: 'visible' }}>
      {/* shadow */}
      <ellipse cx="50" cy="92" rx="22" ry="2.6" fill="rgba(58,42,58,0.10)" />

      {/* ─── Sparkles for cheer ─── */}
      {isCheer && (
        <g>
          <path d="M14 26 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z" fill="#df678f"/>
          <path d="M86 22 l1 3 3 1 -3 1 -1 3 -1 -3 -3 -1 3 -1z" fill="#9391bc"/>
          <circle cx="20" cy="62" r="1.5" fill="#7abcc4"/>
          <circle cx="82" cy="64" r="1.8" fill="#fec1b6"/>
        </g>
      )}

      {/* ─── Ears (round, fox-cat hybrid) ─── */}
      <g>
        <path d="M28 36 Q24 22 36 24 Q40 30 36 38 Z" fill={ear}/>
        <path d="M30 33 Q28 26 34 27 Q36 31 34 36 Z" fill={cheeks}/>
        <path d="M72 36 Q76 22 64 24 Q60 30 64 38 Z" fill={ear}/>
        <path d="M70 33 Q72 26 66 27 Q64 31 66 36 Z" fill={cheeks}/>
      </g>

      {/* ─── Body / head (one round blob) ─── */}
      <ellipse cx="50" cy="58" rx="28" ry="30" fill={accent}/>
      {/* belly patch */}
      <ellipse cx="50" cy="68" rx="16" ry="16" fill={belly}/>
      {/* side shading */}
      <path d="M22 58 Q24 76 36 84 Q26 78 24 64 Z" fill={shade(accent, -0.08)} opacity="0.5"/>

      {/* ─── Cheeks ─── */}
      <ellipse cx="34" cy="60" rx="3.6" ry="2.4" fill={cheeks} opacity="0.85"/>
      <ellipse cx="66" cy="60" rx="3.6" ry="2.4" fill={cheeks} opacity="0.85"/>

      {/* eyes & mouth */}
      {eyes}

      {/* nose */}
      <path d="M48 58.5 Q50 60.5 52 58.5 Q51 60 50 60 Q49 60 48 58.5 Z" fill={lineDark}/>

      {mouth}

      {/* ─── BLUE HAT (beanie) ─── */}
      <g>
        {/* main beanie */}
        <path d="M28 32 Q30 18 50 16 Q70 18 72 32 Q72 36 68 36 L32 36 Q28 36 28 32 Z" fill={hat}/>
        {/* cuff */}
        <rect x="28" y="32" width="44" height="6" rx="3" fill={shade(hat, -0.10)}/>
        {/* pom-pom */}
        <circle cx="50" cy="14" r="5" fill="#fff"/>
        <circle cx="48.5" cy="12.8" r="1.2" fill={shade(hat, -0.05)} opacity="0.4"/>
        {/* shine */}
        <path d="M34 22 Q40 19 48 20" stroke="#fff" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.5"/>
      </g>

      {/* ─── Headphones overlay ─── */}
      {isHP && (
        <g>
          <path d="M22 44 Q22 30 50 28 Q78 30 78 44" stroke="#9391bc" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <ellipse cx="22" cy="52" rx="5" ry="6" fill="#9391bc"/>
          <ellipse cx="78" cy="52" rx="5" ry="6" fill="#9391bc"/>
          <ellipse cx="22" cy="52" rx="2.5" ry="3.5" fill="#df678f"/>
          <ellipse cx="78" cy="52" rx="2.5" ry="3.5" fill="#df678f"/>
        </g>
      )}

      {/* ─── Tiny arms / accessories ─── */}
      {isWave && (
        <g>
          <ellipse cx="78" cy="50" rx="6" ry="5" fill={accent} transform="rotate(20 78 50)"/>
          {/* motion lines */}
          <path d="M86 42 Q90 40 92 36" stroke={hat} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          <path d="M86 48 Q92 46 94 44" stroke={hat} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        </g>
      )}
      {isPoint && (
        <g>
          <ellipse cx="78" cy="60" rx="6" ry="4.5" fill={accent}/>
          <circle cx="86" cy="60" r="2.5" fill={accent}/>
          <path d="M88 58 L92 58" stroke={lineDark} strokeWidth="1.4" strokeLinecap="round" opacity="0.5"/>
        </g>
      )}
      {isCheer && (
        <g>
          {/* both arms up */}
          <ellipse cx="22" cy="44" rx="5" ry="6" fill={accent} transform="rotate(-20 22 44)"/>
          <ellipse cx="78" cy="44" rx="5" ry="6" fill={accent} transform="rotate(20 78 44)"/>
        </g>
      )}
      {isSpeak && (
        <g>
          <ellipse cx="84" cy="36" rx="10" ry="7" fill="#fff" stroke={hat} strokeWidth="1.4"/>
          <path d="M78 41 L74 46 L77 40 Z" fill="#fff" stroke={hat} strokeWidth="1.4"/>
          <circle cx="80" cy="36" r="1" fill={hat}/>
          <circle cx="84" cy="36" r="1" fill={hat}/>
          <circle cx="88" cy="36" r="1" fill={hat}/>
        </g>
      )}
      {isThink && (
        <g>
          <circle cx="78" cy="30" r="2" fill="#fff" stroke={hat} strokeWidth="1"/>
          <circle cx="84" cy="22" r="3.5" fill="#fff" stroke={hat} strokeWidth="1"/>
          <text x="83" y="25" fontSize="6" fill={hat} fontFamily="sans-serif" fontWeight="700">?</text>
        </g>
      )}
      {isStudy && (
        <g>
          {/* tiny book held in front */}
          <rect x="38" y="72" width="24" height="14" rx="2" fill="#df678f"/>
          <rect x="38" y="72" width="24" height="14" rx="2" fill="none" stroke="#fff" strokeWidth="0.8"/>
          <line x1="50" y1="72" x2="50" y2="86" stroke="#fff" strokeWidth="0.8"/>
          <line x1="42" y1="76" x2="48" y2="76" stroke="#fff" strokeWidth="0.6"/>
          <line x1="42" y1="79" x2="47" y2="79" stroke="#fff" strokeWidth="0.6"/>
          <line x1="52" y1="76" x2="58" y2="76" stroke="#fff" strokeWidth="0.6"/>
          <line x1="52" y1="79" x2="57" y2="79" stroke="#fff" strokeWidth="0.6"/>
          {/* paws */}
          <ellipse cx="36" cy="80" rx="4" ry="4" fill={accent}/>
          <ellipse cx="64" cy="80" rx="4" ry="4" fill={accent}/>
        </g>
      )}

      {/* tiny tail wisp */}
      <path d="M76 74 Q86 72 84 64" stroke={accent} strokeWidth="6" fill="none" strokeLinecap="round"/>
      <circle cx="84" cy="63" r="3" fill={cheeks}/>

      {/* feet */}
      <ellipse cx="42" cy="88" rx="5" ry="2.4" fill={shade(accent, -0.06)}/>
      <ellipse cx="58" cy="88" rx="5" ry="2.4" fill={shade(accent, -0.06)}/>
    </svg>
  );

  function shade(hex, amount) {
    if (!hex || hex.startsWith('rgb')) return hex || '#000';
    const h = hex.replace('#','');
    const r = parseInt(h.slice(0,2),16), g = parseInt(h.slice(2,4),16), b = parseInt(h.slice(4,6),16);
    const f = (v) => Math.max(0, Math.min(255, Math.round(v + 255*amount)));
    return `rgb(${f(r)},${f(g)},${f(b)})`;
  }
}

export default Mascot;
import React from 'react';

// Mark variants. All: a cross (the Church) crowning sergeant chevrons (rank).
function Mark({ px, variant }) {
  if (variant === 'argentina') {
    // SAME shape as militar — recolored to Argentina (celeste cross, white + celeste chevrons).
    return (
      <svg viewBox="0 0 96 96" width={px} height={px} aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
        <g stroke="#8FB8D6" strokeWidth="7" strokeLinecap="butt">
          <line x1="48" y1="11" x2="48" y2="41" />
          <line x1="34" y1="23" x2="62" y2="23" />
        </g>
        <polyline points="28,51 48,65 68,51" stroke="#EEE8DC" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <polyline points="28,63 48,77 68,63" stroke="#8FB8D6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }
  if (variant === 'clerical') {
    // the Church, all white — cross + two cream chevrons. Austere, clerical.
    return (
      <svg viewBox="0 0 96 96" width={px} height={px} aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
        <g stroke="#F3EEE4" strokeWidth="7" strokeLinecap="butt">
          <line x1="48" y1="11" x2="48" y2="41" />
          <line x1="34" y1="23" x2="62" y2="23" />
        </g>
        <polyline points="28,51 48,65 68,51" stroke="#F3EEE4" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <polyline points="28,63 48,77 68,63" stroke="#CDBFA8" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }
  // militar: white cross + two olive/neon chevrons.
  return (
    <svg viewBox="0 0 96 96" width={px} height={px} aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
      <g stroke="#F3EEE4" strokeWidth="7" strokeLinecap="butt">
        <line x1="48" y1="11" x2="48" y2="41" />
        <line x1="34" y1="23" x2="62" y2="23" />
      </g>
      <polyline points="28,51 48,65 68,51" stroke="#97A267" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <polyline points="28,63 48,77 68,63" stroke="#34E867" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.55" />
    </svg>
  );
}

const SIZES = {
  sm: { mark: 30, word: 18, sub: 9,  gap: 11 },
  md: { mark: 42, word: 25, sub: 11, gap: 14 },
  lg: { mark: 62, word: 35, sub: 13, gap: 18 },
};

export function Logo({ size = 'md', variant = 'militar', sub = 'diseño verde · clandestino', wordmark = true, ...rest }) {
  const s = SIZES[size] || SIZES.md;
  const subColor = variant === 'argentina' ? 'var(--syv-celeste-500)'
    : variant === 'clerical' ? 'var(--syv-warm-200)'
    : 'var(--syv-green-500)';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'flex-start', gap: s.gap }} {...rest}>
      <Mark px={s.mark} variant={variant} />
      {wordmark && (
        <span style={{ display: 'flex', flexDirection: 'column', gap: 0, lineHeight: 1, paddingTop: Math.round(s.mark * 0.06) }}>
          <span style={{
            fontFamily: 'var(--syv-font-logo)', fontSize: s.word, lineHeight: 1,
            letterSpacing: '.005em', color: 'var(--syv-white)', whiteSpace: 'nowrap',
          }}>SUBORDINACIÓN y VALOR</span>
          {sub && (
            <span style={{
              fontFamily: 'var(--syv-font-mono)', fontSize: s.sub, letterSpacing: '.18em',
              textTransform: 'uppercase', color: subColor, marginTop: 1,
            }}>{sub}</span>
          )}
        </span>
      )}
    </span>
  );
}

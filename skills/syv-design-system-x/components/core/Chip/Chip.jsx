import React from 'react';

const CSS = `
.syv-chip {
  display: inline-flex; align-items: center; gap: 6px;
  font-family: var(--syv-font-mono); font-size: .82rem; letter-spacing: .03em;
  padding: 6px 13px; border-radius: var(--syv-radius-sm);
  border: 1.5px solid var(--syv-ink-600); color: var(--syv-cream-100);
  line-height: 1.2; white-space: nowrap;
}
.syv-chip .syv-chip__dot { width: 6px; height: 6px; border-radius: 999px; background: currentColor; }
.syv-chip--ok   { color: var(--syv-green-300); border-color: rgba(123,138,78,.55); }
.syv-chip--work { color: var(--syv-amber-300); border-color: rgba(224,162,60,.5); }
.syv-chip--stop { color: var(--syv-teal-300);  border-color: rgba(79,166,171,.5); }
.syv-chip--celeste { color: var(--syv-celeste-300); border-color: rgba(143,184,214,.5); }
.syv-chip--bad  { color: var(--syv-bad);        border-color: rgba(217,105,78,.5); }
.syv-chip--solid { color: var(--syv-ink-1000); background: var(--syv-green-500); border-color: var(--syv-green-500); }
`;

function useStyleOnce(id, css) {
  React.useEffect(() => {
    if (document.getElementById(id)) return;
    const el = document.createElement('style');
    el.id = id; el.textContent = css;
    document.head.appendChild(el);
  }, [id, css]);
}

export function Chip({ tone = 'neutral', dot = false, children, className = '', ...rest }) {
  useStyleOnce('syv-chip-css', CSS);
  const mod = tone === 'neutral' ? '' : ` syv-chip--${tone}`;
  return (
    <span className={`syv-chip${mod} ${className}`.trim()} {...rest}>
      {dot && <span className="syv-chip__dot" />}
      {children}
    </span>
  );
}

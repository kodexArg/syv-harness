import React from 'react';

const CSS = `
.syv-card {
  position: relative; background: var(--syv-card-surface);
  border: 1.5px solid var(--syv-ink-600); border-radius: var(--syv-radius-lg);
  padding: 22px 20px; color: var(--syv-warm-200); overflow: hidden;
}
.syv-card--alt { background: var(--syv-card-military); border-color: var(--syv-moss-500); }
.syv-card--emphasis { border-color: var(--syv-green-deep); }
.syv-card__glow { position: absolute; inset: 0; pointer-events: none; background: var(--syv-glow); }
.syv-card > * { position: relative; }
`;

function useStyleOnce(id, css) {
  React.useEffect(() => {
    if (document.getElementById(id)) return;
    const el = document.createElement('style');
    el.id = id; el.textContent = css;
    document.head.appendChild(el);
  }, [id, css]);
}

export function Card({ variant = 'default', glow = false, children, className = '', ...rest }) {
  useStyleOnce('syv-card-css', CSS);
  const mod = variant === 'default' ? '' : ` syv-card--${variant}`;
  return (
    <div className={`syv-card${mod} ${className}`.trim()} {...rest}>
      {glow && <div className="syv-card__glow" />}
      {children}
    </div>
  );
}

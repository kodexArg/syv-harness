import React from 'react';

const CSS = `
.syv-kicker {
  font-family: var(--syv-font-mono); font-size: 12px; letter-spacing: .18em;
  text-transform: uppercase; color: var(--syv-green-500);
  display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 0;
}
.syv-kicker__num { color: var(--syv-warm-200); }
.syv-kicker__sep { color: var(--syv-ink-500); }
`;

function useStyleOnce(id, css) {
  React.useEffect(() => {
    if (document.getElementById(id)) return;
    const el = document.createElement('style');
    el.id = id; el.textContent = css;
    document.head.appendChild(el);
  }, [id, css]);
}

export function Kicker({ num, children, className = '', ...rest }) {
  useStyleOnce('syv-kicker-css', CSS);
  return (
    <p className={`syv-kicker ${className}`.trim()} {...rest}>
      {num != null && <span className="syv-kicker__num">{num}</span>}
      {num != null && <span className="syv-kicker__sep">·</span>}
      {children}
    </p>
  );
}

import React from 'react';

// Self-injecting styles so the component is drop-in (uses the global --syv-* tokens).
const CSS = `
.syv-btn {
  --_bg: transparent; --_fg: var(--syv-cream-100); --_bd: transparent;
  /* accent ramp — overridden by the color modifiers below (default = matte olive) */
  --_accent: var(--syv-green-500); --_accentH: var(--syv-green-400);
  --_accentD: var(--syv-green-600); --_on: var(--syv-ink-1000);
  font-family: var(--syv-font-sans); font-weight: 800; letter-spacing: -0.01em;
  text-transform: lowercase; display: inline-flex; align-items: center;
  justify-content: center; gap: 7px; border-radius: var(--syv-radius-sm);
  border: 1.5px solid var(--_bd); background: var(--_bg); color: var(--_fg);
  cursor: pointer; line-height: 1; white-space: nowrap;
  transition: background var(--syv-dur-fast) var(--syv-ease-settle),
              color var(--syv-dur-fast) var(--syv-ease-settle),
              border-color var(--syv-dur-fast) var(--syv-ease-settle),
              transform var(--syv-dur-fast) var(--syv-ease-settle);
}
.syv-btn:focus-visible { outline: none; box-shadow: 0 0 0 3px rgba(123,138,78,.4); }
.syv-btn:active { transform: translateY(1px); }
.syv-btn[disabled] { cursor: not-allowed; opacity: .42; transform: none; }

/* sized to match the Chip/badge family — a button is a solid badge */
.syv-btn--md { font-size: 13px; padding: 6px 14px; }
.syv-btn--sm { font-size: 11.5px; padding: 5px 11px; }

/* the sometimes-exception: a button in mono, to blend with the badges/terminal */
.syv-btn--mono { font-family: var(--syv-font-mono); font-weight: 500; text-transform: uppercase; letter-spacing: .04em; }
.syv-btn--mono.syv-btn--md { font-size: 12.5px; }
.syv-btn--mono.syv-btn--sm { font-size: 11px; }

/* primary — filled accent on warm black */
.syv-btn--primary { --_bg: var(--_accent); --_fg: var(--_on); --_bd: var(--_accent); }
.syv-btn--primary:hover:not([disabled]) { --_bg: var(--_accentH); --_bd: var(--_accentH); }
.syv-btn--primary:active:not([disabled]) { --_bg: var(--_accentD); --_bd: var(--_accentD); }

/* secondary — hairline, accent text */
.syv-btn--secondary { --_bg: transparent; --_fg: var(--_accent); --_bd: var(--syv-ink-600); }
.syv-btn--secondary:hover:not([disabled]) { --_bd: var(--_accent); --_fg: var(--_accentH); }
.syv-btn--secondary:active:not([disabled]) { --_fg: var(--_accentD); }

/* ghost — text only */
.syv-btn--ghost { --_bg: transparent; --_fg: var(--syv-warm-200); --_bd: transparent; }
.syv-btn--ghost:hover:not([disabled]) { --_fg: var(--_accent); }
.syv-btn--ghost:active:not([disabled]) { --_fg: var(--_accentD); }

/* ── color options (set the accent ramp) ───────────────────────── */
.syv-btn--olive   { --_accent: var(--syv-green-500); --_accentH: var(--syv-green-400); --_accentD: var(--syv-green-600); --_on: var(--syv-ink-1000); }
.syv-btn--celeste { --_accent: var(--syv-celeste-500); --_accentH: var(--syv-celeste-300); --_accentD: #6F9CBF; --_on: var(--syv-ink-1000); }
.syv-btn--amber   { --_accent: var(--syv-amber-500); --_accentH: var(--syv-amber-300); --_accentD: #B97F28; --_on: var(--syv-ink-1000); }
.syv-btn--teal    { --_accent: var(--syv-teal-500); --_accentH: var(--syv-teal-300); --_accentD: #3C7E82; --_on: var(--syv-ink-1000); }
.syv-btn--neon    { --_accent: var(--syv-green-neon); --_accentH: #5BF085; --_accentD: #22C13F; --_on: var(--syv-ink-1000); }
.syv-btn--white   { --_accent: var(--syv-cream-100); --_accentH: #FFFFFF; --_accentD: var(--syv-warm-200); --_on: var(--syv-ink-1000); }
.syv-btn--bad     { --_accent: var(--syv-bad); --_accentH: #E27C63; --_accentD: #B85540; --_on: var(--syv-ink-1000); }
`;

function useStyleOnce(id, css) {
  React.useEffect(() => {
    if (document.getElementById(id)) return;
    const el = document.createElement('style');
    el.id = id; el.textContent = css;
    document.head.appendChild(el);
  }, [id, css]);
}

export function Button({
  variant = 'primary',
  size = 'md',
  color = 'olive',
  mono = false,
  disabled = false,
  children,
  className = '',
  ...rest
}) {
  useStyleOnce('syv-btn-css', CSS);
  const cls = `syv-btn syv-btn--${variant} syv-btn--${size} syv-btn--${color}${mono ? ' syv-btn--mono' : ''} ${className}`.trim();
  return (
    <button className={cls} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}

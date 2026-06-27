import React from 'react';

const CSS = `
.syv-field { display: flex; flex-direction: column; gap: 7px; }
.syv-field__label {
  font-family: var(--syv-font-mono); font-size: 11px; letter-spacing: .12em;
  text-transform: uppercase; color: var(--syv-warm-200);
}
.syv-field__label::before { content: '› '; color: var(--syv-green-500); }

/* ── typewriter text field ──────────────────────────────────────────────
   the text inside reads as struck onto paper: inked, slightly uneven glyphs
   sitting on a ruled platen line, with a flat underscore caret and a faint
   monospace cell grid that engages on focus (the bureaucratic form). */
.syv-input {
  font-family: var(--syv-font-mono); font-size: 15px; letter-spacing: .06em;
  color: var(--syv-cream-100); font-variant-ligatures: none;
  /* INK IMPRESSION — pressed into the page, never perfectly even */
  text-shadow: 0.5px 0.6px 0.4px rgba(8,7,5,.7), -0.2px -0.15px 0 rgba(243,238,228,.18);

  background-color: var(--syv-ink-1000);
  /* layered backgrounds: [platen baseline rule] , [monospace cell grid] */
  background-image:
    linear-gradient(rgba(205,191,168,.34), rgba(205,191,168,.34)),
    repeating-linear-gradient(90deg, transparent 0 calc(1ch - 1px), rgba(205,191,168,.05) calc(1ch - 1px) 1ch);
  background-repeat: no-repeat, no-repeat;
  background-size: calc(100% - 28px) 2px, calc(100% - 28px) 100%;
  background-position: 14px calc(100% - 9px), 14px 0;

  border: 1.5px solid var(--syv-ink-600);
  border-radius: var(--syv-radius-md); padding: 12px 14px 14px; width: 100%;
  box-sizing: border-box; line-height: 1.5;
  caret-color: var(--syv-green-500); caret-shape: underscore;
  transition: border-color var(--syv-dur-fast) var(--syv-ease-settle),
              box-shadow var(--syv-dur-fast) var(--syv-ease-settle),
              background-size var(--syv-dur-base) var(--syv-ease-settle);
}
.syv-input::selection { background: rgba(123,138,78,.35); color: var(--syv-white); text-shadow: none; }
.syv-input::placeholder { color: var(--syv-ink-500); font-style: normal; letter-spacing: .04em; text-shadow: none; }
.syv-input:hover:not(:disabled) { border-color: #4a443c; }
.syv-input:focus {
  outline: none; border-color: var(--syv-green-500);
  /* ribbon engaged: platen line greens, cell grid types in across the carriage */
  background-image:
    linear-gradient(rgba(123,138,78,.6), rgba(123,138,78,.6)),
    repeating-linear-gradient(90deg, transparent 0 calc(1ch - 1px), rgba(123,138,78,.10) calc(1ch - 1px) 1ch);
  background-size: calc(100% - 28px) 1.5px, calc(100% - 28px) 100%;
  box-shadow: inset 0 -10px 16px -12px rgba(123,138,78,.5);
}
.syv-input:disabled { opacity: .42; cursor: not-allowed; text-shadow: none; }
.syv-input--bad { border-color: var(--syv-bad); }
.syv-input--bad:focus {
  /* red ribbon */
  background-image:
    linear-gradient(rgba(217,105,78,.65), rgba(217,105,78,.65)),
    repeating-linear-gradient(90deg, transparent 0 calc(1ch - 1px), rgba(217,105,78,.10) calc(1ch - 1px) 1ch);
  box-shadow: inset 0 -10px 16px -12px rgba(217,105,78,.5);
}
.syv-field__hint { font-family: var(--syv-font-mono); font-size: 11px; color: var(--syv-ink-500); }
.syv-field__hint--bad { color: var(--syv-bad); }
`;

function useStyleOnce(id, css) {
  React.useEffect(() => {
    if (document.getElementById(id)) return;
    const el = document.createElement('style');
    el.id = id; el.textContent = css;
    document.head.appendChild(el);
  }, [id, css]);
}

export function Input({ label, hint, invalid = false, id, className = '', ...rest }) {
  useStyleOnce('syv-input-css', CSS);
  const autoId = React.useId();
  const fieldId = id || autoId;
  return (
    <div className="syv-field">
      {label && <label className="syv-field__label" htmlFor={fieldId}>{label}</label>}
      <input
        id={fieldId}
        className={`syv-input${invalid ? ' syv-input--bad' : ''} ${className}`.trim()}
        aria-invalid={invalid || undefined}
        {...rest}
      />
      {hint && <span className={`syv-field__hint${invalid ? ' syv-field__hint--bad' : ''}`}>{hint}</span>}
    </div>
  );
}

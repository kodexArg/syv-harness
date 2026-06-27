/* @ds-bundle: {"format":3,"namespace":"SubordinaciNYValorDiseOVerde_ce3823","components":[{"name":"Button","sourcePath":"components/core/Button/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card/Card.jsx"},{"name":"Chip","sourcePath":"components/core/Chip/Chip.jsx"},{"name":"Input","sourcePath":"components/core/Input/Input.jsx"},{"name":"Kicker","sourcePath":"components/core/Kicker/Kicker.jsx"},{"name":"Logo","sourcePath":"components/core/Logo/Logo.jsx"},{"name":"Switch","sourcePath":"components/core/Switch/Switch.jsx"}],"sourceHashes":{"components/core/Button/Button.jsx":"54af744fd143","components/core/Card/Card.jsx":"b06b3cfcf2ce","components/core/Chip/Chip.jsx":"328b18f9c27a","components/core/Input/Input.jsx":"ac143907c7af","components/core/Kicker/Kicker.jsx":"df7445267868","components/core/Logo/Logo.jsx":"3ef98f6b6c32","components/core/Switch/Switch.jsx":"c119908b3408","ui_kits/presentation/screens.jsx":"1d861e8fa2f1"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SubordinaciNYValorDiseOVerde_ce3823 = window.SubordinaciNYValorDiseOVerde_ce3823 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Button/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
    el.id = id;
    el.textContent = css;
    document.head.appendChild(el);
  }, [id, css]);
}
function Button({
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
  return /*#__PURE__*/React.createElement("button", _extends({
    className: cls,
    disabled: disabled
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
    el.id = id;
    el.textContent = css;
    document.head.appendChild(el);
  }, [id, css]);
}
function Card({
  variant = 'default',
  glow = false,
  children,
  className = '',
  ...rest
}) {
  useStyleOnce('syv-card-css', CSS);
  const mod = variant === 'default' ? '' : ` syv-card--${variant}`;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `syv-card${mod} ${className}`.trim()
  }, rest), glow && /*#__PURE__*/React.createElement("div", {
    className: "syv-card__glow"
  }), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Chip/Chip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
    el.id = id;
    el.textContent = css;
    document.head.appendChild(el);
  }, [id, css]);
}
function Chip({
  tone = 'neutral',
  dot = false,
  children,
  className = '',
  ...rest
}) {
  useStyleOnce('syv-chip-css', CSS);
  const mod = tone === 'neutral' ? '' : ` syv-chip--${tone}`;
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `syv-chip${mod} ${className}`.trim()
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    className: "syv-chip__dot"
  }), children);
}
Object.assign(__ds_scope, { Chip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Chip/Chip.jsx", error: String((e && e.message) || e) }); }

// components/core/Input/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.syv-field { display: flex; flex-direction: column; gap: 7px; }
.syv-field__label {
  font-family: var(--syv-font-mono); font-size: 11px; letter-spacing: .12em;
  text-transform: uppercase; color: var(--syv-warm-200);
}
.syv-field__label::before { content: '› '; color: var(--syv-green-500); }

/* ── typewriter text field ──────────────────────────────────────────────
   the text inside reads as struck onto paper: inked, slightly uneven glyphs
   sitting on a ruled platen line, with a blinking block caret and a faint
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
  caret-color: var(--syv-green-500); caret-shape: block;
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
    el.id = id;
    el.textContent = css;
    document.head.appendChild(el);
  }, [id, css]);
}
function Input({
  label,
  hint,
  invalid = false,
  id,
  className = '',
  ...rest
}) {
  useStyleOnce('syv-input-css', CSS);
  const autoId = React.useId();
  const fieldId = id || autoId;
  return /*#__PURE__*/React.createElement("div", {
    className: "syv-field"
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "syv-field__label",
    htmlFor: fieldId
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    id: fieldId,
    className: `syv-input${invalid ? ' syv-input--bad' : ''} ${className}`.trim(),
    "aria-invalid": invalid || undefined
  }, rest)), hint && /*#__PURE__*/React.createElement("span", {
    className: `syv-field__hint${invalid ? ' syv-field__hint--bad' : ''}`
  }, hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/Kicker/Kicker.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
    el.id = id;
    el.textContent = css;
    document.head.appendChild(el);
  }, [id, css]);
}
function Kicker({
  num,
  children,
  className = '',
  ...rest
}) {
  useStyleOnce('syv-kicker-css', CSS);
  return /*#__PURE__*/React.createElement("p", _extends({
    className: `syv-kicker ${className}`.trim()
  }, rest), num != null && /*#__PURE__*/React.createElement("span", {
    className: "syv-kicker__num"
  }, num), num != null && /*#__PURE__*/React.createElement("span", {
    className: "syv-kicker__sep"
  }, "\xB7"), children);
}
Object.assign(__ds_scope, { Kicker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Kicker/Kicker.jsx", error: String((e && e.message) || e) }); }

// components/core/Logo/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Mark variants. All: a cross (the Church) crowning sergeant chevrons (rank).
function Mark({
  px,
  variant
}) {
  if (variant === 'argentina') {
    // SAME shape as militar — recolored to Argentina (celeste cross, white + celeste chevrons).
    return /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 96 96",
      width: px,
      height: px,
      "aria-hidden": "true",
      style: {
        flex: 'none',
        display: 'block'
      }
    }, /*#__PURE__*/React.createElement("g", {
      stroke: "#8FB8D6",
      strokeWidth: "7",
      strokeLinecap: "butt"
    }, /*#__PURE__*/React.createElement("line", {
      x1: "48",
      y1: "11",
      x2: "48",
      y2: "41"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "34",
      y1: "23",
      x2: "62",
      y2: "23"
    })), /*#__PURE__*/React.createElement("polyline", {
      points: "28,51 48,65 68,51",
      stroke: "#EEE8DC",
      strokeWidth: "8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      fill: "none"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "28,63 48,77 68,63",
      stroke: "#8FB8D6",
      strokeWidth: "8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      fill: "none"
    }));
  }
  if (variant === 'clerical') {
    // the Church, all white — cross + two cream chevrons. Austere, clerical.
    return /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 96 96",
      width: px,
      height: px,
      "aria-hidden": "true",
      style: {
        flex: 'none',
        display: 'block'
      }
    }, /*#__PURE__*/React.createElement("g", {
      stroke: "#F3EEE4",
      strokeWidth: "7",
      strokeLinecap: "butt"
    }, /*#__PURE__*/React.createElement("line", {
      x1: "48",
      y1: "11",
      x2: "48",
      y2: "41"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "34",
      y1: "23",
      x2: "62",
      y2: "23"
    })), /*#__PURE__*/React.createElement("polyline", {
      points: "28,51 48,65 68,51",
      stroke: "#F3EEE4",
      strokeWidth: "8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      fill: "none"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "28,63 48,77 68,63",
      stroke: "#CDBFA8",
      strokeWidth: "8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      fill: "none"
    }));
  }
  // militar: white cross + two olive/neon chevrons.
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 96 96",
    width: px,
    height: px,
    "aria-hidden": "true",
    style: {
      flex: 'none',
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("g", {
    stroke: "#F3EEE4",
    strokeWidth: "7",
    strokeLinecap: "butt"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "48",
    y1: "11",
    x2: "48",
    y2: "41"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "34",
    y1: "23",
    x2: "62",
    y2: "23"
  })), /*#__PURE__*/React.createElement("polyline", {
    points: "28,51 48,65 68,51",
    stroke: "#97A267",
    strokeWidth: "8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "28,63 48,77 68,63",
    stroke: "#34E867",
    strokeWidth: "8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    opacity: "0.55"
  }));
}
const SIZES = {
  sm: {
    mark: 30,
    word: 18,
    sub: 9,
    gap: 11
  },
  md: {
    mark: 42,
    word: 25,
    sub: 11,
    gap: 14
  },
  lg: {
    mark: 62,
    word: 35,
    sub: 13,
    gap: 18
  }
};
function Logo({
  size = 'md',
  variant = 'militar',
  sub = 'diseño verde · clandestino',
  wordmark = true,
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;
  const subColor = variant === 'argentina' ? 'var(--syv-celeste-500)' : variant === 'clerical' ? 'var(--syv-warm-200)' : 'var(--syv-green-500)';
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'flex-start',
      gap: s.gap
    }
  }, rest), /*#__PURE__*/React.createElement(Mark, {
    px: s.mark,
    variant: variant
  }), wordmark && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 0,
      lineHeight: 1,
      paddingTop: Math.round(s.mark * 0.06)
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--syv-font-logo)',
      fontSize: s.word,
      lineHeight: 1,
      letterSpacing: '.005em',
      color: 'var(--syv-white)',
      whiteSpace: 'nowrap'
    }
  }, "SUBORDINACI\xD3N y VALOR"), sub && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--syv-font-mono)',
      fontSize: s.sub,
      letterSpacing: '.18em',
      textTransform: 'uppercase',
      color: subColor,
      marginTop: 1
    }
  }, sub)));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Logo/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Switch/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.syv-switch {
  display: inline-flex; align-items: center; gap: 11px; cursor: pointer;
  font-family: var(--syv-font-sans); font-size: 15px; color: var(--syv-warm-200);
  user-select: none;
}
.syv-switch input { position: absolute; opacity: 0; width: 0; height: 0; }
.syv-switch__track {
  width: 44px; height: 26px; border-radius: var(--syv-radius-md); flex: none;
  background: var(--syv-ink-1000); border: 1.5px solid var(--syv-ink-600);
  position: relative; transition: background var(--syv-dur-medium) var(--syv-ease-settle),
              border-color var(--syv-dur-medium) var(--syv-ease-settle);
}
.syv-switch__thumb {
  position: absolute; top: 3px; left: 3px; width: 17px; height: 17px;
  border-radius: var(--syv-radius-sm); background: var(--syv-warm-200);
  transition: transform var(--syv-dur-medium) var(--syv-ease-settle),
              background var(--syv-dur-medium) var(--syv-ease-settle);
}
.syv-switch input:checked + .syv-switch__track {
  background: var(--syv-green-500); border-color: var(--syv-green-500);
}
.syv-switch input:checked + .syv-switch__track .syv-switch__thumb {
  transform: translateX(18px); background: var(--syv-ink-1000);
}
.syv-switch input:focus-visible + .syv-switch__track { box-shadow: 0 0 0 3px rgba(123,138,78,.4); }
.syv-switch--disabled { opacity: .45; cursor: not-allowed; }
`;
function useStyleOnce(id, css) {
  React.useEffect(() => {
    if (document.getElementById(id)) return;
    const el = document.createElement('style');
    el.id = id;
    el.textContent = css;
    document.head.appendChild(el);
  }, [id, css]);
}
function Switch({
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  children,
  className = '',
  ...rest
}) {
  useStyleOnce('syv-switch-css', CSS);
  return /*#__PURE__*/React.createElement("label", {
    className: `syv-switch${disabled ? ' syv-switch--disabled' : ''} ${className}`.trim()
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    checked: checked,
    defaultChecked: defaultChecked,
    onChange: onChange,
    disabled: disabled
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "syv-switch__track"
  }, /*#__PURE__*/React.createElement("span", {
    className: "syv-switch__thumb"
  })), children && /*#__PURE__*/React.createElement("span", null, children));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Switch/Switch.jsx", error: String((e && e.message) || e) }); }

// ui_kits/presentation/screens.jsx
try { (() => {
/* Subordinación y Valor — Diseño Verde · Presentation UI kit
   Faithful recreation of the SyV lore-presentation surface (mirrors syv-astro/global.css
   patterns), recolored to phosphor green. Composes the core primitives from the bundle.
   Exports screen components to window for index.html to mount. */

const NS = window.SubordinaciNYValorDiseOVerde_ce3823;
const {
  Button,
  Chip,
  Card,
  Kicker,
  Switch,
  Logo
} = NS;

/* ---------- header ---------- */
function Header() {
  const nav = ['presente', 'facciones', 'cronología'];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 5,
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '14px 20px',
      background: 'rgba(26,32,26,.86)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1.5px solid var(--syv-moss-500)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    width: "30",
    height: "30",
    alt: "",
    style: {
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--syv-font-logo)',
      fontSize: 16,
      letterSpacing: '.005em',
      color: 'var(--syv-white)',
      whiteSpace: 'nowrap'
    }
  }, "SUBORDINACI\xD3N y VALOR"), /*#__PURE__*/React.createElement("nav", {
    style: {
      marginLeft: 'auto',
      display: 'none',
      gap: 18
    },
    className: "syv-nav"
  }, nav.map(n => /*#__PURE__*/React.createElement("a", {
    key: n,
    href: '#' + n,
    style: {
      fontFamily: 'var(--syv-font-mono)',
      fontSize: 12,
      letterSpacing: '.1em',
      textTransform: 'uppercase',
      color: 'var(--syv-warm-200)',
      textDecoration: 'none',
      borderBottom: 'none'
    }
  }, n))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto'
    },
    className: "syv-header-cta"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm"
  }, "expediente")));
}

/* ---------- hero ---------- */
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    id: "presente",
    style: {
      position: 'relative',
      padding: '52px 20px 40px',
      maxWidth: 720,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(Kicker, {
    num: "2178"
  }, "el presente eterno"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--syv-font-sans)',
      fontWeight: 800,
      fontSize: 'clamp(2.4rem, 12vw, 3.6rem)',
      lineHeight: 1.06,
      letterSpacing: '-.02em',
      textTransform: 'lowercase',
      color: 'var(--syv-cream-100)',
      margin: '12px 0 18px'
    }
  }, "la llovizna perpetua cae sobre d\xE1rsena"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--syv-font-sans)',
      fontSize: 18,
      lineHeight: 1.55,
      color: 'var(--syv-warm-200)',
      margin: '0 0 26px',
      maxWidth: '54ch'
    }
  }, "cinco millones de almas entre el muro de veinte metros y el r\xEDo. \xFAltimo reducto de civilizaci\xF3n en un continente que enterr\xF3 el progreso bajo escombros y fe.", ' ', /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--syv-cream-100)',
      fontWeight: 800
    }
  }, "dios primero. la espada despu\xE9s.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "entrar a la ciudad"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost"
  }, "leer el anatema")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement(Chip, {
    tone: "ok",
    dot: true
  }, "teocracia militar"), /*#__PURE__*/React.createElement(Chip, {
    tone: "celeste"
  }, "confederaci\xF3n argentina"), /*#__PURE__*/React.createElement(Chip, {
    tone: "stop"
  }, "tecnolog\xEDa proscrita")));
}

/* ---------- facciones (interactive filter + expand) ---------- */
const FACTIONS = [{
  id: 'sia',
  name: 'sagrada inquisición',
  kicker: 'cirujanos del alma',
  side: 'leal',
  body: 'cazan herejía con bisturí y martillo. poder de arresto, juicio y ejecución. responden solo ante el papa.'
}, {
  id: 'union',
  name: 'la unión',
  kicker: 'gremio de comercio',
  side: 'leal',
  body: 'controlan la economía real. su mercado negro mueve tecnología prohibida, información y favores. indispensables y corruptos.'
}, {
  id: 'arpistas',
  name: 'los arpistas',
  kicker: 'red de preservadores',
  side: 'proscrito',
  body: 'ocultan bibliotecas digitales y código fuente de las qia. creen que el anatema es suicidio civilizacional a largo plazo.'
}, {
  id: 'guardianes',
  name: 'guardianes de la memoria',
  kicker: 'menos de veinte',
  side: 'proscrito',
  body: 'archivistas obsesivos del mundo perdido. coleccionan artefactos pre-anatema como reliquias sagradas.'
}, {
  id: 'resistencia',
  name: 'resistencia subterránea',
  kicker: 'las tuberías',
  side: 'proscrito',
  body: 'movimiento anarquista de base. sueñan con derrocar la teocracia. idealistas, violentos y condenados.'
}, {
  id: 'armada',
  name: 'fuerzas armadas',
  kicker: 'paz armada',
  side: 'leal',
  body: 'la armada (dársena, leal a la iglesia) vs el ejército (córdoba, leal a la república). conviven sin dispararse.'
}];
function FactionCard({
  f,
  open,
  onToggle
}) {
  const tone = f.side === 'leal' ? 'ok' : 'stop';
  return /*#__PURE__*/React.createElement(Card, {
    variant: open ? 'emphasis' : 'default',
    glow: open
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onToggle,
    style: {
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Kicker, null, f.kicker), /*#__PURE__*/React.createElement(Chip, {
    tone: tone
  }, f.side)), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--syv-font-sans)',
      fontWeight: 500,
      fontSize: 20,
      textTransform: 'lowercase',
      color: 'var(--syv-cream-100)',
      margin: '8px 0 0'
    }
  }, f.name), /*#__PURE__*/React.createElement("div", {
    style: {
      maxHeight: open ? 200 : 0,
      overflow: 'hidden',
      transition: 'max-height var(--syv-dur-slow) var(--syv-ease-settle)'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--syv-font-sans)',
      fontSize: 15,
      lineHeight: 1.55,
      color: 'var(--syv-warm-200)',
      margin: '12px 0 0'
    }
  }, f.body)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--syv-font-mono)',
      fontSize: 11,
      letterSpacing: '.1em',
      textTransform: 'uppercase',
      color: 'var(--syv-ink-500)',
      marginTop: 12
    }
  }, open ? '— cerrar expediente' : '+ abrir expediente')));
}
function Factions() {
  const [filter, setFilter] = React.useState('todas');
  const [open, setOpen] = React.useState('arpistas');
  const filters = ['todas', 'leal', 'proscrito'];
  const shown = FACTIONS.filter(f => filter === 'todas' || f.side === filter);
  return /*#__PURE__*/React.createElement("section", {
    id: "facciones",
    style: {
      padding: '20px 20px 48px',
      maxWidth: 720,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(Kicker, {
    num: "04"
  }, "las facciones en pugna"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--syv-font-sans)',
      fontWeight: 800,
      fontSize: 'clamp(1.7rem, 8vw, 2.2rem)',
      lineHeight: 1.08,
      letterSpacing: '-.02em',
      textTransform: 'lowercase',
      color: 'var(--syv-cream-100)',
      margin: '10px 0 18px'
    }
  }, "qui\xE9n gobierna las almas"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginBottom: 18
    }
  }, filters.map(fl => /*#__PURE__*/React.createElement("button", {
    key: fl,
    onClick: () => setFilter(fl),
    style: {
      font: 'inherit',
      cursor: 'pointer',
      padding: '6px 14px',
      borderRadius: 'var(--syv-radius-md)',
      fontFamily: 'var(--syv-font-mono)',
      fontSize: 12,
      letterSpacing: '.04em',
      textTransform: 'lowercase',
      background: filter === fl ? 'var(--syv-green-500)' : 'transparent',
      color: filter === fl ? 'var(--syv-ink-1000)' : 'var(--syv-warm-200)',
      border: filter === fl ? '1.5px solid var(--syv-green-500)' : 'var(--syv-hairline)',
      transition: 'all var(--syv-dur-fast) var(--syv-ease-settle)'
    }
  }, fl))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 14
    }
  }, shown.map(f => /*#__PURE__*/React.createElement(FactionCard, {
    key: f.id,
    f: f,
    open: open === f.id,
    onToggle: () => setOpen(open === f.id ? null : f.id)
  }))));
}

/* ---------- cronología (terminal + timeline) ---------- */
const TIMELINE = [{
  year: '2030',
  t: 'el meteorito',
  d: 'el cielo sobre buenos aires se abrió. cráter de 850 metros. el país se desintegró.'
}, {
  year: '2048',
  t: 'el fin de los secretos',
  d: 'las qia descifraron toda encriptación mundial. la confianza murió. tomaron el control.'
}, {
  year: '2061',
  t: 'el gran silencio',
  d: 'tres días apagando la red neuronal del planeta. las qia muertas o dormidas. pero libres.'
}, {
  year: '2178',
  t: 'el presente eterno',
  d: 'la confederación argentina de pie. magullada, disminuida, asustada, pero de pie.'
}];
function Timeline() {
  const [reduced, setReduced] = React.useState(false);
  return /*#__PURE__*/React.createElement("section", {
    id: "cronolog\xEDa",
    style: {
      padding: '20px 20px 56px',
      maxWidth: 720,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(Kicker, {
    num: "03"
  }, "los a\xF1os que nos hicieron"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--syv-font-sans)',
      fontWeight: 800,
      fontSize: 'clamp(1.7rem, 8vw, 2.2rem)',
      lineHeight: 1.08,
      letterSpacing: '-.02em',
      textTransform: 'lowercase',
      color: 'var(--syv-cream-100)',
      margin: '10px 0 16px'
    }
  }, "la herida que salv\xF3 al mundo"), /*#__PURE__*/React.createElement("pre", {
    style: {
      fontFamily: 'var(--syv-font-mono)',
      fontSize: 14,
      lineHeight: 1.7,
      background: 'var(--syv-ink-1000)',
      border: 'var(--syv-hairline)',
      borderRadius: 'var(--syv-radius-md)',
      padding: 16,
      margin: '0 0 20px',
      color: 'var(--syv-cream-100)',
      overflowX: 'auto'
    }
  }, `> status --anatema-mecánico
`, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--syv-green-400)'
    }
  }, "  estado:  permanente \xB7 global \xB7 absoluto"), `
`, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--syv-amber-300)'
    }
  }, "  firma:   13 de marzo de 2061, c\xF3rdoba"), `
  doctrina: la tecnología digital es herejía`), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement(Switch, {
    checked: reduced,
    onChange: e => setReduced(e.target.checked)
  }, "condensar l\xEDnea de tiempo")), /*#__PURE__*/React.createElement(Card, {
    variant: "alt"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: reduced ? 8 : 14
    }
  }, TIMELINE.map(e => /*#__PURE__*/React.createElement("div", {
    key: e.year,
    style: {
      display: 'flex',
      gap: 16,
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--syv-font-mono)',
      fontSize: 14,
      color: 'var(--syv-green-500)',
      flex: 'none',
      width: 52
    }
  }, e.year), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--syv-font-sans)',
      fontWeight: 500,
      fontSize: 17,
      color: 'var(--syv-cream-100)',
      textTransform: 'lowercase'
    }
  }, e.t), !reduced && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--syv-font-sans)',
      fontSize: 14,
      lineHeight: 1.5,
      color: 'var(--syv-warm-200)',
      margin: '3px 0 0'
    }
  }, e.d)))))), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--syv-ink-500)',
      fontFamily: 'var(--syv-font-mono)',
      fontSize: 12,
      letterSpacing: '.1em',
      textAlign: 'center',
      margin: '38px 0 0'
    }
  }, "\u2014 compilado por el hermano archivista, orden de los cronistas de d\xE1rsena"));
}
function PresentationApp() {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "syv-glow"
  }), /*#__PURE__*/React.createElement(Header, null), /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(Factions, null), /*#__PURE__*/React.createElement(Timeline, null));
}
Object.assign(window, {
  PresentationApp
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/presentation/screens.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Chip = __ds_scope.Chip;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Kicker = __ds_scope.Kicker;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Switch = __ds_scope.Switch;

})();

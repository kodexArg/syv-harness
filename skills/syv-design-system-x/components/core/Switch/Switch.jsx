import React from 'react';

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
    el.id = id; el.textContent = css;
    document.head.appendChild(el);
  }, [id, css]);
}

export function Switch({ checked, defaultChecked, onChange, disabled = false, children, className = '', ...rest }) {
  useStyleOnce('syv-switch-css', CSS);
  return (
    <label className={`syv-switch${disabled ? ' syv-switch--disabled' : ''} ${className}`.trim()}>
      <input
        type="checkbox"
        checked={checked}
        defaultChecked={defaultChecked}
        onChange={onChange}
        disabled={disabled}
        {...rest}
      />
      <span className="syv-switch__track"><span className="syv-switch__thumb" /></span>
      {children && <span>{children}</span>}
    </label>
  );
}

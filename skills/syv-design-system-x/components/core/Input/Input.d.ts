import { InputHTMLAttributes, ReactNode } from 'react';

/**
 * Text input with optional mono label + hint. Warm-black well, hairline border that
 * lights phosphor-green on focus. md radius (16px).
 *
 * @startingPoint section="Core" subtitle="Text field with label + hint" viewport="700x180"
 */
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Mono uppercase field label. */
  label?: ReactNode;
  /** Helper / error text under the field. */
  hint?: ReactNode;
  /** Error state — red hairline + red hint. @default false */
  invalid?: boolean;
}

export function Input(props: InputProps): JSX.Element;

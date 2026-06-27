import { ReactNode, ChangeEventHandler } from 'react';

/**
 * Toggle switch — warm-black track that fills phosphor-green when on. Optional
 * trailing label.
 *
 * @startingPoint section="Core" subtitle="Toggle switch with label" viewport="700x110"
 */
export interface SwitchProps {
  /** Controlled checked state. */
  checked?: boolean;
  /** Uncontrolled initial state. */
  defaultChecked?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  /** @default false */
  disabled?: boolean;
  /** Trailing label. */
  children?: ReactNode;
}

export function Switch(props: SwitchProps): JSX.Element;

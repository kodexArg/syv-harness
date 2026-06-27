import { ReactNode, ButtonHTMLAttributes } from 'react';

/**
 * Badge-sized solid button in the SyV system. Same footprint as a Chip; the button is
 * the solid sibling. Lowercase Nunito 800 by default; set `mono` for the uppercase
 * monospace treatment that blends with the badges/terminal. Lead with `primary`
 * (filled matte olive); `secondary` is a hairline outline; `ghost` is text-only.
 *
 * @startingPoint section="Core" subtitle="Button — primary / secondary / ghost" viewport="640x300"
 */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual emphasis. @default "primary" */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** @default "md" */
  size?: 'sm' | 'md';
  /** Accent color ramp. @default "olive" */
  color?: 'olive' | 'celeste' | 'amber' | 'teal' | 'neon' | 'white' | 'bad';
  /** Use the monospace/uppercase treatment (blends with badges). @default false */
  mono?: boolean;
  /** @default false */
  disabled?: boolean;
  children?: ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;

import { HTMLAttributes } from 'react';

/**
 * The SyV brand logo — the unrepeatable aesthetic exception. A cross (the Church)
 * crowning sergeant chevrons (rank), beside the wordmark set in the military stencil
 * font (`--syv-font-logo`) with the mono kicker line tucked below, almost underlining it.
 * This is the ONLY place the stencil font and this lockup appear.
 *
 * Three variants:
 *  - `militar`  — white cross + olive/neon chevrons (default).
 *  - `argentina` — same shape, recolored: celeste cross + white & celeste chevrons.
 *  - `clerical` — the Church, all white: white cross + cream chevrons.
 *
 * @startingPoint section="Core" subtitle="Brand logo — militar / argentina / clerical" viewport="700x140"
 */
export interface LogoProps extends HTMLAttributes<HTMLSpanElement> {
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  /** Color variant. @default "militar" */
  variant?: 'militar' | 'argentina' | 'clerical';
  /** Mono underscore line under the wordmark. Pass "" to hide. @default "diseño verde · clandestino" */
  sub?: string;
  /** Show the wordmark + sub (false = mark only). @default true */
  wordmark?: boolean;
}

export function Logo(props: LogoProps): JSX.Element;

import { ReactNode, HTMLAttributes } from 'react';

/**
 * Kicker eyebrow — DM Mono, wide tracking, UPPERCASE. The ONLY uppercase element
 * in the system. Sits above headings; optional leading number.
 *
 * @startingPoint section="Core" subtitle="Mono uppercase eyebrow" viewport="700x100"
 */
export interface KickerProps extends HTMLAttributes<HTMLParagraphElement> {
  /** Optional leading section number, e.g. "01". */
  num?: string | number;
  children?: ReactNode;
}

export function Kicker(props: KickerProps): JSX.Element;

import { ReactNode, HTMLAttributes } from 'react';

/**
 * Surface card — gradient warm-black fill, 1.5px hairline, 28px radius. No shadow;
 * optional off-center phosphor glow layer. The default content container.
 *
 * @startingPoint section="Core" subtitle="Surface card — default / alt / emphasis" viewport="700x240"
 */
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** `default` warm-black gradient; `alt` military moss-green surface; `emphasis` green-deep hairline. @default "default" */
  variant?: 'default' | 'alt' | 'emphasis';
  /** Paint the off-center phosphor radial glow inside the card. @default false */
  glow?: boolean;
  children?: ReactNode;
}

export function Card(props: CardProps): JSX.Element;

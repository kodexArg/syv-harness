import { ReactNode, HTMLAttributes } from 'react';

/**
 * Mono pill chip / badge — the SyV signature status token. DM Mono, pill radius,
 * hairline border tinted by tone. Use for statuses, tags, faction labels.
 *
 * @startingPoint section="Core" subtitle="Status chip — ok / work / stop / solid" viewport="700x140"
 */
export interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  /** Color voice. `neutral` cream; `ok` green; `work` amber; `stop` teal; `celeste` institutional blue; `bad` warm-red; `solid` filled green. @default "neutral" */
  tone?: 'neutral' | 'ok' | 'work' | 'stop' | 'celeste' | 'bad' | 'solid';
  /** Show a leading status dot. @default false */
  dot?: boolean;
  children?: ReactNode;
}

export function Chip(props: ChipProps): JSX.Element;

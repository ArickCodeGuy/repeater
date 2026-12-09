import type { KButtonProps } from 'figmaclone-uikit';

export type ListCardAction = {
  /** Shown as tooltip and read by screen readers */
  label: string;
  icon: NonNullable<KButtonProps['iconLeft']>;
  onClick: () => void;
  disabled?: boolean;
};

export type ListCardProps = {
  title: string;
  /** Shown truncated to `DESCRIPTION_MAX_LENGTH`; full text on hover */
  description: string;
  /** Where clicking the card leads. Without it the card is not a link */
  to?: string;
  actions?: ListCardAction[];
};

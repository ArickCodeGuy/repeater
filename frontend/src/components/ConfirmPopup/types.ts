import type { ReactNode } from 'react';
import type { KButtonProps } from 'react-uikit';

/** What to ask: passed to `useConfirm().ask` */
export type ConfirmRequest = {
  title: string;
  /** Explains what will happen */
  message: ReactNode;
  /** Label of the confirm button */
  confirmText: string;
  confirmIcon?: KButtonProps['iconLeft'];
  /** Runs the action. The popup closes right after */
  onConfirm: () => void;
};

export type ConfirmPopupProps = ConfirmRequest & {
  isShown: boolean;
  close: () => void;
};

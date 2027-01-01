import type { ConfirmRequest } from '../../components/ConfirmPopup/types';
import { pluralizeCards } from '../../utils/pluralizeCards';

// Questions of the bulk actions of "Added cards" and "Deleted cards".
// Changes stay in the form until "Save", like every other change on this page

export const removeAllQuestion = (
  count: number,
  onConfirm: () => void,
): ConfirmRequest => ({
  title: 'Remove all cards?',
  message: `${pluralizeCards(count)} will be removed from the playlist. Their stats are kept, and they stay in the deck, so you can add them again.`,
  confirmText: 'Remove all',
  confirmIcon: 'trash',
  onConfirm,
});

export const addAllQuestion = (
  count: number,
  deckName: string | undefined,
  onConfirm: () => void,
): ConfirmRequest => ({
  title: 'Add all cards?',
  message: `${pluralizeCards(count)} of the deck "${deckName ?? ''}" will be added to the playlist: every card that isn't added or in "Deleted cards".`,
  confirmText: 'Add all',
  confirmIcon: 'plus',
  onConfirm,
});

export const removeAllDeletedQuestion = (
  count: number,
  onConfirm: () => void,
): ConfirmRequest => ({
  title: 'Clear "Deleted cards"?',
  message: `${pluralizeCards(count)} will leave "Deleted cards". They won't be added back, but "Add all" and "Add from deck" can add them again.`,
  confirmText: 'Remove all',
  confirmIcon: 'trash',
  onConfirm,
});

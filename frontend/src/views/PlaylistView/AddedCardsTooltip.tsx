import { TooltipActions } from '../../components/InfoTooltip/TooltipActions';
import type { TooltipAction } from '../../components/InfoTooltip/TooltipActions';

const PLAYLIST_ACTIONS: TooltipAction[] = [
  { icon: 'trash', text: 'Remove all: empty the list (stats are kept)' },
  {
    icon: 'table-list',
    text: 'Add from deck: pick cards from a table of the deck',
  },
  { icon: 'plus', text: 'Add all: every deck card not added or deleted yet' },
  {
    icon: 'eye-slash',
    text: 'Hide / show answers: hidden ones show on hover, to test yourself',
  },
  { icon: 'circle-minus', text: 'Remove a card (row or selected)' },
  {
    icon: 'ban',
    text: 'Move to "Deleted cards": never added back by "Add all"',
  },
];

const DECK_ACTIONS: TooltipAction[] = [
  { icon: 'pen', text: 'Update the card in the deck' },
  {
    icon: 'trash',
    text: 'Delete the card from the deck and all its playlists',
  },
];

/** Help of "Added cards". `canEditDeck`: the rows can also change the deck's cards */
export function AddedCardsTooltip({ canEditDeck }: { canEditDeck: boolean }) {
  return (
    <>
      <TooltipActions
        actions={
          canEditDeck
            ? [...PLAYLIST_ACTIONS, ...DECK_ACTIONS]
            : PLAYLIST_ACTIONS
        }
      />
      Playlist changes apply when you save it; deck changes right away
    </>
  );
}

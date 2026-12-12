import { TooltipActions } from '../../components/InfoTooltip/TooltipActions';
import type { TooltipAction } from '../../components/InfoTooltip/TooltipActions';

const VIEW_PLAYLIST: TooltipAction = {
  icon: 'eye',
  text: 'View playlist: edit it, see its cards and stats',
};
const SHUFFLE_BY_HARDNESS: TooltipAction = {
  icon: 'shuffle',
  text: 'Shuffle by hardness and play: the cards you miss most come first',
};
const DOWNLOAD_PLAYLIST: TooltipAction = {
  icon: 'file-arrow-down',
  text: 'Download as JSON, with your stats',
};
const CREATE_PLAYLIST: TooltipAction = {
  icon: 'plus',
  text: 'Create playlist: practice the cards of this deck',
};
const DOWNLOAD_DECK: TooltipAction = {
  icon: 'file-arrow-down',
  text: 'Download as JSON, to share it or create a copy from the file',
};
const PLAY = 'Click a card to play it in random order';

/** Help of "Local Playlists" on `/offline` */
export function LocalPlaylistsTooltip() {
  return (
    <TooltipActions
      click={PLAY}
      actions={[
        VIEW_PLAYLIST,
        SHUFFLE_BY_HARDNESS,
        DOWNLOAD_PLAYLIST,
        { icon: 'trash', text: 'Delete playlist from this browser' },
      ]}
    />
  );
}

/** Help of "Local Decks" on `/offline` */
export function LocalDecksTooltip() {
  return (
    <TooltipActions
      click="Click a card to open the deck and edit its cards"
      actions={[
        CREATE_PLAYLIST,
        DOWNLOAD_DECK,
        {
          icon: 'trash',
          text: 'Delete deck from this browser (its playlists are kept)',
        },
      ]}
    />
  );
}

/** Help of "Online Playlists" on `/online` */
export function OnlinePlaylistsTooltip() {
  return (
    <TooltipActions
      click={`${PLAY}. Results are saved to your account`}
      actions={[
        VIEW_PLAYLIST,
        SHUFFLE_BY_HARDNESS,
        DOWNLOAD_PLAYLIST,
        { icon: 'trash', text: 'Delete playlist from your account' },
      ]}
    />
  );
}

/** Help of "Online Decks" on `/online` */
export function OnlineDecksTooltip() {
  return (
    <TooltipActions
      click="Click a card to open the deck (read only if it isn't yours)"
      actions={[
        CREATE_PLAYLIST,
        DOWNLOAD_DECK,
        { icon: 'trash', text: 'Delete deck from the server (your own only)' },
      ]}
    />
  );
}

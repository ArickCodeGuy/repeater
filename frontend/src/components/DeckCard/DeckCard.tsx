import { useNavigate } from 'react-router-dom';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { deckToFile } from '../../utils/deckToFile';
import { downloadJson } from '../../utils/downloadJson';
import { getCreatePlaylistUrl } from '../../utils/getCreatePlaylistUrl';
import { toFileName } from '../../utils/toFileName';
import { canAddPlaylist } from '../../storage/playlistsStorage';
import { PLAYLISTS_LIMIT_MESSAGE } from '../../storage/LimitError';
import { showErrorAlert } from '../Alert/showAlert';
import { ListCard } from '../ListCard/ListCard';
import { showDeleteDeckPopup } from '../Popup/showPopup';
import type { ListCardAction } from '../ListCard/types';
import type { DeckCardProps } from './types';

/** Card click opens the deck page. "Delete deck" asks to confirm first */
export function DeckCard({ deck }: DeckCardProps) {
  const navigate = useNavigate();

  const actions: ListCardAction[] = [
    {
      label: 'Create playlist',
      icon: 'plus',
      onClick: () =>
        canAddPlaylist()
          ? navigate(getCreatePlaylistUrl(deck.id))
          : showErrorAlert({
              title: 'Playlist limit reached',
              content: PLAYLISTS_LIMIT_MESSAGE,
            }),
    },
    {
      label: 'Download as JSON',
      icon: 'file-arrow-down',
      onClick: () =>
        downloadJson(`${toFileName(deck.name)}.json`, deckToFile(deck)),
    },
    {
      label: 'Delete deck',
      icon: 'trash',
      onClick: () => showDeleteDeckPopup(deck.id, deck.name),
    },
  ];

  return (
    <ListCard
      title={deck.name}
      description={deck.description}
      to={replaceRouteParams('DECK', { id: deck.id })}
      actions={actions}
    />
  );
}

import type { PlaylistFullDto } from '@repeater/shared';
import { useNavigate } from 'react-router-dom';
import { getCreatePlaylistUrl } from '../../utils/getCreatePlaylistUrl';
import type { PlaylistCreateRouteState } from './types';
import type { usePlaylistForm } from './usePlaylistForm';

/** Form values the draft keeps when the deck changes */
type DraftForm = Pick<
  ReturnType<typeof usePlaylistForm>,
  'name' | 'description' | 'items' | 'deletedItems' | 'stats'
>;

/**
 * Deck select of the create page: opens the create page of the picked deck, keeping the form
 * as it is: name, description, added and deleted cards, stats
 */
export function useChangeDraftDeck(
  online: boolean,
  playlist: PlaylistFullDto,
  form: DraftForm,
): (deckId: number) => void {
  const navigate = useNavigate();

  return (deckId) => {
    const state: PlaylistCreateRouteState = {
      draft: {
        ...playlist,
        name: form.name,
        description: form.description,
        deck_id: deckId,
        items: form.items,
        deleted_items: form.deletedItems,
        stats: form.stats,
      },
      keepCards: true,
    };
    navigate(getCreatePlaylistUrl(deckId, { online }), {
      replace: true,
      state,
    });
  };
}

import type { DeckDto } from '@repeater/shared';
import { useState } from 'react';
import { deckController } from '../api/deckController';
import {
  errorToMessage,
  showErrorAlert,
  showSuccessAlert,
} from '../components/Alert/showAlert';

/** "Publish" and "Unpublish" of the user's own online deck: changes only `is_public` */
export function usePublishDeck() {
  const [publishing, setPublishing] = useState(false);

  /** Resolves with the changed deck, or `null` if the request failed */
  const setPublic = async (
    deck: Pick<DeckDto, 'id' | 'name'>,
    isPublic: boolean,
  ): Promise<DeckDto | null> => {
    setPublishing(true);
    try {
      const changed = isPublic
        ? await deckController.publish(deck.id)
        : await deckController.unpublish(deck.id);
      showSuccessAlert({
        title: isPublic
          ? `"${deck.name}" published`
          : `"${deck.name}" unpublished`,
        content: isPublic
          ? 'Other users can now find and use it'
          : 'It is private: only you can see it',
      });
      return changed;
    } catch (err) {
      showErrorAlert({
        title: isPublic
          ? 'Could not publish the deck'
          : 'Could not unpublish the deck',
        content: errorToMessage(err),
      });
      return null;
    } finally {
      setPublishing(false);
    }
  };

  return { setPublic, publishing };
}

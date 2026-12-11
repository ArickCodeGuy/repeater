import type { DeckFullDto } from '@repeater/shared';
import { KTitle } from 'react-uikit';
import { useLocation } from 'react-router-dom';
import { useServerDeck } from '../../hooks/useServerDeck';
import { createPlaylistDraft } from '../../utils/createPlaylistDraft';
import { useGameSource } from '../GameView/useGameSource';
import { PlaylistForm } from './PlaylistForm';
import type { PlaylistCreateRouteState } from './types';

/**
 * New playlist of `deck`. `online`: created on the server, with the deck fetched from it.
 * Filled from the route state's `draft` if there is one ("Create from JSON")
 */
export function NewPlaylistForm({
  deck,
  online = false,
}: {
  deck: DeckFullDto;
  online?: boolean;
}) {
  const state = useLocation().state as PlaylistCreateRouteState;
  return (
    <PlaylistForm
      playlist={createPlaylistDraft(deck, state?.draft, {
        keepCards: state?.keepCards,
      })}
      isCreate
      onlineDeck={online ? deck : undefined}
    />
  );
}

/** Create page of an online playlist: the deck comes from the server, nothing from this browser */
export function NewOnlinePlaylist({ deckId }: { deckId: number }) {
  const state = useServerDeck(deckId);
  switch (state.status) {
    case 'loading':
      return <p>Loading…</p>;
    case 'notFound':
      return <KTitle>Deck not found</KTitle>;
    case 'error':
      return (
        <>
          <KTitle>Could not load the deck</KTitle>
          <p>{state.message}</p>
        </>
      );
    case 'loaded':
      return <NewPlaylistForm deck={state.deck} online />;
  }
}

/** Online playlist `id` with its deck, fetched from the server */
export function OnlinePlaylist({ id }: { id: string | undefined }) {
  const state = useGameSource(id, true);
  switch (state.status) {
    case 'loading':
      return <p>Loading…</p>;
    case 'notFound':
      return <KTitle>Playlist not found</KTitle>;
    case 'error':
      return (
        <>
          <KTitle>Could not load the playlist</KTitle>
          <p>{state.message}</p>
        </>
      );
    case 'loaded':
      return (
        <PlaylistForm
          playlist={state.source.playlist}
          isCreate={false}
          onlineDeck={state.source.deck}
        />
      );
  }
}

import { KSelect, type KSelectOption } from 'react-uikit';
import { useNavigate } from 'react-router-dom';
import { useStoredDecks } from '../../hooks/useStoredDecks';
import { useUserInfo } from '../../hooks/useUserInfo';
import { getCreatePlaylistUrl } from '../../utils/getCreatePlaylistUrl';

type PlaylistDeckSelectProps = {
  /** Selected deck; also listed if it isn't among the options (another user's public deck) */
  deck?: { id: number; name: string };
  /** Only a new playlist can change its deck */
  disabled?: boolean;
  /** Another deck was picked. By default its empty create page opens */
  onChange?: (deckId: number) => void;
};

type FieldProps = PlaylistDeckSelectProps & {
  decks: { id: number; name: string }[];
  online: boolean;
  placeholder: string;
};

/** "Deck" select. Picking one opens the create page of a playlist of that deck */
function DeckSelectField({
  deck,
  disabled,
  decks,
  online,
  placeholder,
  onChange,
}: FieldProps) {
  const navigate = useNavigate();
  const listed = deck && !decks.some((d) => d.id === deck.id);
  const options: KSelectOption<number>[] = [
    ...(listed ? [deck] : []),
    ...decks,
  ].map((d) => ({ value: d.id, label: d.name }));

  return (
    <KSelect
      label="Deck"
      placeholder={placeholder}
      options={options}
      value={deck?.id}
      disabled={disabled || options.length === 0}
      onChange={(id) => {
        if (id === deck?.id) return;
        if (onChange) onChange(id);
        else navigate(getCreatePlaylistUrl(id, { online }), { replace: true });
      }}
    />
  );
}

/** Decks stored in this browser */
export function LocalDeckSelect(props: PlaylistDeckSelectProps) {
  const decks = useStoredDecks();
  return (
    <DeckSelectField
      {...props}
      decks={decks}
      online={false}
      placeholder={decks.length ? 'Choose a deck' : 'No decks in this browser'}
    />
  );
}

/** Decks saved to the account, fetched from the server */
export function OnlineDeckSelect(props: PlaylistDeckSelectProps) {
  const info = useUserInfo();
  const decks = info.status === 'loaded' ? info.info.decks : [];
  const placeholder = {
    signedOut: 'Sign in to see your decks',
    loading: 'Loading…',
    error: 'Could not load your decks',
    loaded: decks.length ? 'Choose a deck' : 'No online decks yet',
  }[info.status];
  return (
    <DeckSelectField
      {...props}
      decks={decks}
      online
      placeholder={placeholder}
    />
  );
}

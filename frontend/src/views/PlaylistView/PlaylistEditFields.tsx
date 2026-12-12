import type { DeckFullDto } from '@repeater/shared';
import { NameDescriptionFields } from '../../components/NameDescriptionFields/NameDescriptionFields';
import { PlaylistDeckLink } from './PlaylistDeckLink';
import { CSSProperties } from 'react';

type PlaylistEditFieldsProps = {
  name: string;
  description: string;
  onNameChange: (name: string) => void;
  onDescriptionChange: (description: string) => void;
  deckId: number;
  /** The deck, if it is stored or fetched */
  deck: DeckFullDto | undefined;
  /** New playlist: the deck can still be changed */
  isCreate: boolean;
  /** Online playlist: the deck select lists the account's decks */
  online: boolean;
  /** Another deck was picked */
  onDeckChange: (deckId: number) => void;
};

/** Fields of the playlist form: name, description and deck */
export function PlaylistEditFields(props: PlaylistEditFieldsProps) {
  return (
    <>
      <div className="krow" style={{ '--column-gap': '10px' } as CSSProperties}>
        <div className="kcol-12">
          <NameDescriptionFields
            name={props.name}
            description={props.description}
            onNameChange={props.onNameChange}
            onDescriptionChange={props.onDescriptionChange}
          />
        </div>
        <div className="kcol-12">
          <PlaylistDeckLink
            deckId={props.deckId}
            deck={props.deck}
            isCreate={props.isCreate}
            online={props.online}
            onDeckChange={props.onDeckChange}
          />
        </div>
      </div>
    </>
  );
}

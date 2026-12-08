import type { DeckItemDto } from '@repeater/shared';

export type CreateCardPopupProps = {
  isShown: boolean;
  close: () => void;
  /** Card to edit: fills the editors. Omit to create a new card */
  card?: Pick<DeckItemDto, 'question' | 'answer'>;
  /** Serialized `DeckItemContent` of both sides. The popup closes right after */
  onSubmit: (question: string, answer: string) => void;
};

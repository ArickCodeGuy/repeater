export type CreateCardPopupProps = {
  isShown: boolean;
  close: () => void;
  /** Serialized `DeckItemContent` of both sides. The popup closes right after */
  onCreate: (question: string, answer: string) => void;
};

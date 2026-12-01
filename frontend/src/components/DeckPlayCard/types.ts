import { DeckItemContent } from '@repeater/shared';

export type DeckPlayCardProps = {
  front: DeckItemContent;
  back: DeckItemContent;
  showAnswer?: boolean;
};

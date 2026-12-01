import './styles.scss';
import { DeckItemContentString } from '@repeater/shared';
import type { DeckItemContentViewProps } from './types';

/**
 * Renders any `DeckItemContent`.
 * Add a branch here for each new content type.
 */
export function DeckItemContentView({ content }: DeckItemContentViewProps) {
  if (content instanceof DeckItemContentString) {
    return <div className="DeckItemContentView string">{content.str}</div>;
  }

  return (
    <div className="DeckItemContentView unsupported">
      Unsupported content: {content.type}
    </div>
  );
}

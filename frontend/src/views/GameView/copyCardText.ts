import type { DeckItemContent } from '@repeater/shared';
import {
  showErrorAlert,
  showSuccessAlert,
} from '../../components/Alert/showAlert';
import { copyText } from '../../utils/copyText';
import { deckItemContentToText } from '../../utils/deckItemContentToText';
import { truncate } from '../../utils/truncate';

/** Copies the text of the card side on screen and tells whether it worked */
export async function copyCardText(content: DeckItemContent): Promise<void> {
  const text = deckItemContentToText(content);
  try {
    await copyText(text);
  } catch {
    showErrorAlert({
      title: 'Could not copy',
      content: 'The browser did not allow access to the clipboard',
    });
    return;
  }
  showSuccessAlert({ title: 'Copied', content: truncate(text, 80) });
}

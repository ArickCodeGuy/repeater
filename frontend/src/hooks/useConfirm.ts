import { useState } from 'react';
import type {
  ConfirmPopupProps,
  ConfirmRequest,
} from '../components/ConfirmPopup/types';

/**
 * State of one `ConfirmPopup`: `ask` opens it with a question.
 * Render `<ConfirmPopup {...confirm.popupProps} />` when `popupProps` is set.
 * The last request is kept after closing, so the popup keeps its text while it hides
 */
export function useConfirm() {
  const [request, setRequest] = useState<ConfirmRequest>();
  const [isShown, setShown] = useState(false);

  const ask = (next: ConfirmRequest) => {
    setRequest(next);
    setShown(true);
  };

  const popupProps: ConfirmPopupProps | undefined = request && {
    ...request,
    isShown,
    close: () => setShown(false),
  };

  return { ask, popupProps };
}

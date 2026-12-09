import { store } from '../../store/store';
import { alertShown, type Alert } from '../../store/alerts';
import { ApiError, DEFAULT_ERROR_MESSAGES } from '../../api/ApiError';
import { LimitError } from '../../storage/LimitError';

type ShowAlertOptions = {
  title?: string;
  content?: string;
  /** ms, `0` keeps it until closed by hand. Default `ALERT_TIMEOUT` */
  timeout?: number;
};

function show(type: Alert['type'], options: ShowAlertOptions): void {
  store.dispatch(
    alertShown({
      type,
      title: options.title ?? '',
      content: options.content ?? '',
      timeout: options.timeout,
    }),
  );
}

export function showSuccessAlert(options: ShowAlertOptions): void {
  show('SUCCESS', options);
}

export function showWarningAlert(options: ShowAlertOptions): void {
  show('WARNING', options);
}

export function showErrorAlert(options: ShowAlertOptions): void {
  show('ERROR', options);
}

/** Text for a failed action: the message of `ApiError` or `LimitError`, a generic one otherwise */
export function errorToMessage(err: unknown): string {
  return err instanceof ApiError || err instanceof LimitError
    ? err.message
    : DEFAULT_ERROR_MESSAGES[0];
}

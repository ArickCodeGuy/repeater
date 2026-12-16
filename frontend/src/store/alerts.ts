import type { KAlertType } from 'react-uikit';
import { createStore, useStore } from './createStore';

export type AlertType = KAlertType;

export type Alert = {
  id: number;
  type: AlertType;
  title: string;
  content: string;
  /** Closes itself after this many ms, `0` stays until closed by hand */
  timeout: number;
};

export type AlertsStore = Alert[];

/** Default `Alert['timeout']` */
const ALERT_TIMEOUT = 5000;

/** Oldest alerts are dropped beyond this, so a burst of errors can't fill the screen */
const MAX_ALERTS = 5;

let lastId = 0;

const alertsStore = createStore<AlertsStore>([]);

export function alertShown(
  alert: Omit<Alert, 'id' | 'timeout'> & { timeout?: number },
): void {
  const added: Alert = {
    ...alert,
    id: ++lastId,
    timeout: alert.timeout ?? ALERT_TIMEOUT,
  };
  alertsStore.set((alerts) => [...alerts, added].slice(-MAX_ALERTS));
}

export function alertClosed(id: Alert['id']): void {
  alertsStore.set((alerts) =>
    alerts.some((alert) => alert.id === id)
      ? alerts.filter((alert) => alert.id !== id)
      : alerts,
  );
}

export function useAlerts(): AlertsStore {
  return useStore(alertsStore, (alerts) => alerts);
}

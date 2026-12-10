import { ROUTER_ROUTES } from '../router/constants';

/** Page listing a deck's or playlist's kind: `/online` for the server's, `/offline` for this browser's */
export function getSectionRoute(online: boolean): string {
  return online ? ROUTER_ROUTES.ONLINE : ROUTER_ROUTES.OFFLINE;
}

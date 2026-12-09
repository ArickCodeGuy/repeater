import type { UserInfoDto } from '@repeater/shared';
import { request } from './http';

const USER_ERRORS: Record<number, string> = {
  401: 'Sign in to see your online decks and playlists',
  404: 'Not found',
};

/** Decks saved to the signed-in user's account, and the user's online playlists */
function getInfo(signal?: AbortSignal): Promise<UserInfoDto> {
  return request({ url: '/user/info', signal }, USER_ERRORS);
}

/** Saves deck `id` (public, or own) to the account */
function addDeck(id: number): Promise<void> {
  return request({ method: 'POST', url: `/user-deck/${id}` }, USER_ERRORS);
}

/** Removes deck `id` from the account; the deck itself stays */
function removeDeck(id: number): Promise<void> {
  return request({ method: 'DELETE', url: `/user-deck/${id}` }, USER_ERRORS);
}

export const userController = {
  getInfo,
  addDeck,
  removeDeck,
};

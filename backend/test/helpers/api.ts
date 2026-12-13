import type { DeckFullDto, DeckItemDto, PlaylistFullDto } from '@repeater/shared';
import type { TestApp } from './app';

type Api = TestApp['api'];
/** Request headers, as `.set()` takes them */
export type Headers = Record<string, string>;

export type TestUser = {
  id: number;
  username: string;
  token: string;
  auth: Headers;
};

export const PASSWORD = 'correct-horse';

/** Serialized `DeckItemContent` of type String */
export const content = (str: string) => JSON.stringify({ type: 'String', str });

/** Deck card for create/update bodies; `id` `-1` creates it */
export const card = (question: string, answer = `${question}?`, id = -1): DeckItemDto => ({
  id,
  question: content(question),
  answer: content(answer),
});

/** `count` new cards named `Q1`, `Q2`, ... */
export const cards = (count: number, prefix = 'Q') =>
  Array.from({ length: count }, (_, i) => card(`${prefix}${i + 1}`));

/** Signs up `username` and returns its id and token */
export async function signUp(api: Api, username = 'alice'): Promise<TestUser> {
  const { body } = await api
    .post('/auth/sign-up')
    .send({ username, password: PASSWORD })
    .expect(201);
  const auth = { Authorization: `Bearer ${body.token as string}` };
  const me = await api.get('/auth/me').set(auth).expect(200);
  return { id: me.body.id as number, username, token: body.token as string, auth };
}

/** Creates a deck of `user` (private) with `items` (default: 3 cards) */
export async function createDeck(
  api: Api,
  user: TestUser,
  { name = 'Capitals', description = '', items = cards(3), isPublic = false } = {},
): Promise<DeckFullDto> {
  const { body } = await api
    .post('/deck/create')
    .set(user.auth)
    .send({ name, description, items })
    .expect(201);
  if (isPublic) await api.post('/deck/publish').set(user.auth).send({ id: body.id }).expect(200);
  return { ...(body as DeckFullDto), is_public: isPublic };
}

/** Creates a playlist of `user` with all cards of `deck` added */
export async function createPlaylist(
  api: Api,
  user: TestUser,
  deck: DeckFullDto,
  {
    name = 'Playlist',
    items = deck.items.map((item) => item.id),
    deleted_items = [] as number[],
  } = {},
): Promise<PlaylistFullDto> {
  const { body } = await api
    .post('/playlist/create')
    .set(user.auth)
    .send({ name, description: '', deck_id: deck.id, items, deleted_items })
    .expect(201);
  return body as PlaylistFullDto;
}

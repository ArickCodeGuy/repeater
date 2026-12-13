import { describe, expect, it } from 'vitest';
import { PASSWORD } from './helpers/api';
import { useTestApp } from './helpers/setup';

describe('POST /auth/sign-up', () => {
  const t = useTestApp();
  const signUp = (body: object) => t().api.post('/auth/sign-up').send(body);

  it('creates the user and returns a token for them', async () => {
    const { body } = await signUp({ username: 'alice', password: PASSWORD }).expect(201);
    expect(body).toEqual({ token: expect.any(String) });
    const me = await t()
      .api.get('/auth/me')
      .set({ Authorization: `Bearer ${body.token}` });
    expect(me.body).toEqual({ id: 1, username: 'alice' });
  });

  it('stores a hash, never the password itself', async () => {
    await signUp({ username: 'alice', password: PASSWORD }).expect(201);
    const [user] = await t().db.query<{ password: string }[]>('SELECT password FROM "User"');
    expect(user.password).not.toBe(PASSWORD);
    expect(user.password).toMatch(/^\$2[aby]\$/);
  });

  it('refuses a taken username with 409', async () => {
    await signUp({ username: 'alice', password: PASSWORD }).expect(201);
    await signUp({ username: 'alice', password: 'another-password' }).expect(409);
  });

  it('treats usernames as case sensitive', async () => {
    await signUp({ username: 'alice', password: PASSWORD }).expect(201);
    await signUp({ username: 'Alice', password: PASSWORD }).expect(201);
  });

  it.each([
    ['3 characters', 'abc'],
    ['32 characters', 'a'.repeat(32)],
    ['letters, digits, _ . -', 'A_b.c-9'],
  ])('accepts a username of %s', async (_, username) => {
    await signUp({ username, password: PASSWORD }).expect(201);
  });

  it.each([
    ['2 characters', 'ab'],
    ['33 characters', 'a'.repeat(33)],
    ['a space', 'al ice'],
    ['other symbols', 'alice!'],
    ['non-Latin letters', 'алиса'],
    ['a number', 12345],
  ])('rejects a username of %s with 400', async (_, username) => {
    await signUp({ username, password: PASSWORD }).expect(400);
  });

  it('accepts passwords of 8 and 72 characters', async () => {
    await signUp({ username: 'alice', password: 'p'.repeat(8) }).expect(201);
    await signUp({ username: 'bob', password: 'p'.repeat(72) }).expect(201);
  });

  it.each([
    ['7 characters', 'p'.repeat(7)],
    ['73 characters', 'p'.repeat(73)],
    ['a number', 12345678],
  ])('rejects a password of %s with 400', async (_, password) => {
    await signUp({ username: 'alice', password }).expect(400);
  });

  it.each([
    ['no body', {}],
    ['no password', { username: 'alice' }],
    ['no username', { password: PASSWORD }],
  ])('rejects %s with 400', async (_, body) => {
    await signUp(body).expect(400);
  });
});

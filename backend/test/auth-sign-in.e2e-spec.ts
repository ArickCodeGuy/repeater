import { describe, expect, it } from 'vitest';
import { PASSWORD, signUp } from './helpers/api';
import { useTestApp } from './helpers/setup';

describe('POST /auth/sign-in', () => {
  const t = useTestApp();
  const signIn = (body: object) => t().api.post('/auth/sign-in').send(body);

  it('returns 200 and a token of the user', async () => {
    const alice = await signUp(t().api, 'alice');
    const { body } = await signIn({ username: 'alice', password: PASSWORD }).expect(200);
    const me = await t()
      .api.get('/auth/me')
      .set({ Authorization: `Bearer ${body.token}` });
    expect(me.body).toEqual({ id: alice.id, username: 'alice' });
  });

  it('rejects a wrong password with 401', async () => {
    await signUp(t().api, 'alice');
    const res = await signIn({ username: 'alice', password: 'wrong-password' }).expect(401);
    expect(res.body.message).toBe('Invalid username or password');
  });

  it('rejects an unknown user with the same 401 (does not reveal which users exist)', async () => {
    const res = await signIn({ username: 'nobody', password: PASSWORD }).expect(401);
    expect(res.body.message).toBe('Invalid username or password');
  });

  it('matches the username exactly (case sensitive)', async () => {
    await signUp(t().api, 'alice');
    await signIn({ username: 'Alice', password: PASSWORD }).expect(401);
  });

  it.each([
    ['no body', {}],
    ['a too short username', { username: 'al', password: PASSWORD }],
    ['a too short password', { username: 'alice', password: 'short' }],
    ['a number as password', { username: 'alice', password: 12345678 }],
  ])('rejects %s with 400', async (_, body) => {
    await signIn(body).expect(400);
  });
});

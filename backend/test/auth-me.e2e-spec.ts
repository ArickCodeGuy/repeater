import { JwtService } from '@nestjs/jwt';
import { describe, expect, it } from 'vitest';
import { signUp } from './helpers/api';
import { useTestApp } from './helpers/setup';

describe('GET /auth/me', () => {
  const t = useTestApp();
  const me = (authorization?: string) => {
    const req = t().api.get('/auth/me');
    return authorization === undefined ? req : req.set('Authorization', authorization);
  };

  it('returns the id and username, without the password', async () => {
    const alice = await signUp(t().api, 'alice');
    const { body } = await me(`Bearer ${alice.token}`).expect(200);
    expect(body).toEqual({ id: alice.id, username: 'alice' });
  });

  it('rejects a request without a token with 401', () => me().expect(401));

  it.each([
    ['another scheme', 'Basic abc'],
    ['no token', 'Bearer'],
    ['no token after the scheme', 'Bearer '],
    ['a malformed token', 'Bearer not-a-jwt'],
  ])('rejects %s with 401', async (_, header) => {
    await me(header).expect(401);
  });

  it('rejects a token signed with another secret with 401', async () => {
    const forged = await new JwtService({ secret: 'other-secret' }).signAsync({
      sub: 1,
      username: 'alice',
    });
    await signUp(t().api, 'alice');
    await me(`Bearer ${forged}`).expect(401);
  });

  it('rejects an expired token with 401', async () => {
    const alice = await signUp(t().api, 'alice');
    const expired = await t()
      .app.get(JwtService)
      .signAsync({ sub: alice.id, username: 'alice' }, { expiresIn: '1ms' });
    await me(`Bearer ${expired}`).expect(401);
  });

  it('returns 404 when the user of a valid token was deleted', async () => {
    const alice = await signUp(t().api, 'alice');
    await t().db.query('DELETE FROM "User" WHERE id = $1', [alice.id]);
    await me(`Bearer ${alice.token}`).expect(404);
  });
});

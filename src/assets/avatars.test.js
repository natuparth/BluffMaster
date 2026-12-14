import { avatarSrc } from './avatars';

test('resolves avatar image URLs', () => {
  expect(avatarSrc('001')).toBeTruthy();
  expect(avatarSrc('016')).toBeTruthy();
});

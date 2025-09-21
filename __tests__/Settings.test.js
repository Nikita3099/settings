import Settings from '../src/Settings';

test('defaults only', () => {
  const s = new Settings();
  expect(s.settings.get('theme')).toBe('dark');
});

test('override theme', () => {
  const s = new Settings();
  s.setUserSetting('theme', 'light');
  expect(s.settings.get('theme')).toBe('light');
});

test('user settings do not affect defaults', () => {
  const s = new Settings();
  s.setUserSetting('music', 'off');
  expect(s.defaultSettings.get('music')).toBe('trance');
});

// The examples of /go-tieng-viet-lan-tieng-anh/. Keys and results come from feature-steps.json; this
// file only groups them and says which words are English, since "em" or "mai" are typed the same way.
export const ENGLISH_WORDS = [
  'order', 'good', 'morning', 'npm', 'install', 'restart', 'server', 'review', 'code', 'deploy', 'happy',
  'birthday', 'coffee', 'deadline', 'check', 'mail', 'reply', 'feedback', 'file', 'config.json', 'issue',
  'fix', 'booking', 'wifi', 'party', 'meeting',
];

export const MIXED_GROUPS = [
  { name: 'Nhắn tin', examples: ['mix-morning', 'mix-birthday', 'mix-coffee'] },
  { name: 'Teencode', examples: ['teen-wifi', 'teen-party', 'teen-meeting', 'teen-mail'] },
  { name: 'Công việc', examples: ['mix-deadline', 'mix-mail', 'mix-feedback'] },
  { name: 'Lập trình', examples: ['mix-review', 'mix-config', 'mix-issue'] },
] as const;

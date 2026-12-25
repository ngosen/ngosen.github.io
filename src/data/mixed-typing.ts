// The examples of /go-tieng-viet-lan-tieng-anh/. Keys and results come from feature-steps.json; this
// file only groups them and says which words are English, since "em" or "mai" are typed the same way.
export const ENGLISH_WORDS = [
  'order', 'good', 'morning', 'npm', 'install', 'restart', 'server', 'review', 'code', 'deploy', 'happy',
  'birthday', 'coffee', 'deadline', 'check', 'mail', 'reply', 'feedback', 'file', 'config.json', 'issue',
  'fix', 'booking', 'wifi', 'party', 'meeting',
];

// The phrase each group plays in the comparison is one of its own examples.
export const MIXED_GROUPS = [
  { name: 'Nhắn tin', plays: 'morning', examples: ['mix-morning', 'mix-birthday', 'mix-coffee'] },
  { name: 'Teencode', plays: 'party', examples: ['teen-wifi', 'mix-party', 'teen-meeting', 'teen-mail'] },
  { name: 'Công việc', plays: 'booking', examples: ['mix-deadline', 'mix-booking', 'mix-feedback'] },
  { name: 'Lập trình', plays: 'issue', examples: ['mix-issue', 'mix-npm', 'mix-review', 'mix-config'] },
] as const;

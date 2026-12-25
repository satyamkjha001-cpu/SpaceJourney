import type { Story } from '@/places/types'

export const story: Story = {
  title: 'Enter the unknown',
  lines: [
    'Soon there were only rocks. Big ones, snoring in the dark.',
    'Then they woke. “TURN BACK,” they rumbled, and rolled together like a wall.',
    'Pip was a little bit afraid. “But somebody out there said hello,” Pip told them.',
    'The rocks looked at one another. Then, very slowly, they rolled aside.',
  ],
  // when each line starts, 0 to 1 through the place
  breaks: [0, 0.24, 0.47, 0.7],
  fact: {
    name: 'Asteroids',
    what: 'Rocks left over from when the planets were made, about 4.6 billion years ago. Most circle the Sun between Mars and Jupiter.',
    special: 'Put every rock in that belt together and it would still weigh far less than our Moon.',
  },
  picture: 'Five big, cross-faced rocks roll together into a wall in front of Pip’s toy rocket',
}

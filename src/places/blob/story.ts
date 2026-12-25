import type { Story } from '@/places/types'

export const story: Story = {
  title: 'Dimensions',
  lines: [
    'On the other side was someone with no shape at all. “What should I be?” it asked.',
    '“Whatever you like,” said Pip. “I’d be your friend anyway.”',
  ],
  action: { label: 'Change its shape', does: 'reshape' },
  fact: {
    name: 'A floating drop',
    what: 'This friend is made up, but liquids really do this in space. With nothing to hold them down, they wobble and pull into a ball.',
    special: 'Astronauts on the space station have played with floating balls of water.',
  },
  picture: 'A soft, smiling shape that changes from a ball to a cube to a ring',
}

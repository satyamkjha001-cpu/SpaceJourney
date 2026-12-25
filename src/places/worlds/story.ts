import type { Story } from '@/places/types'

export const story: Story = {
  title: 'Three worlds',
  lines: [
    '“The voice went past me,” creaked the ice world. “It sounded cold.”',
    '“WHAT VOICE?” roared the storm world, who never stopped to listen.',
    '“It fell into the sea,” whispered the fire world. “I couldn’t follow.”',
  ],
  // when each line starts, 0 to 1 through the place
  breaks: [0, 0.287, 0.715],
  action: { label: 'Visit this world', does: 'visitWorld' },
  fact: {
    name: 'A gas giant',
    what: 'Veyr is made up, but Jupiter and Saturn are like this: huge balls of mostly gas, with no ground to stand on.',
    special:
      'Jupiter’s Great Red Spot is a storm wider than the Earth. People have watched it for more than 150 years.',
  },
  picture:
    'A striped world with a ring and a crown of clouds roars so loudly that Pip’s toy rocket is blown backwards',
}

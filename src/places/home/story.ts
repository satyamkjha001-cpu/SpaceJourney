import type { Story } from '@/places/types'

export const story: Story = {
  title: 'It was you calling',
  lines: [
    'It was Pip’s own “Hello?” It had gone all the way round the sky and come home.',
    'Only now, the sky was full of friends. And every one of them would answer.',
  ],
  action: { label: 'Say hello', does: 'sayHello', stillLabel: 'Back to the hill' },
  fact: {
    name: 'A message into space',
    what: 'Sound cannot travel through empty space, but radio waves can. That is how we talk to spacecraft.',
    special:
      'Two Voyager spacecraft left Earth in 1977, each with a golden record on board. It says hello in 55 languages.',
  },
  picture: 'Pip on the hill turns round, smiles and waves at you',
}

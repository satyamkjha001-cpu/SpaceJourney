import type { Fact } from '@/places/types'

/** One of the three worlds you can visit. */
export interface World {
  name: string
  says: string
  /** its middle, in the scene */
  spot: number[]
  /** the sound it makes when tapped */
  tapSound: string
  fact: Fact
}

export const WORLDS: World[] = [
  {
    name: 'Ossun',
    says: '“Hum to me,” says Ossun. “I get so cold, and nobody hums any more.”',
    spot: [0, 0, 0],
    tapSound: 'ice',
    fact: {
      name: 'An ice world',
      what: 'Ossun is made up, but icy worlds are real. Enceladus, a moon of Saturn, is covered in ice from top to bottom.',
      special: 'Enceladus has a hidden sea under its ice, and it sprays that water out into space.',
    },
  },
  {
    name: 'Veyr',
    says: '“SORRY!” booms Veyr. “I only shout so I don’t feel alone.”',
    spot: [5.4, 0.15, -0.5],
    tapSound: 'storm',
    fact: {
      name: 'A gas giant',
      what: 'Veyr is made up, but Jupiter and Saturn are like this: huge balls of mostly gas, with no ground to stand on.',
      special:
        'Jupiter’s Great Red Spot is a storm wider than the Earth. People have watched it for more than 150 years.',
    },
  },
  {
    name: 'Cindra',
    says: '“We take turns staying awake,” whispers Cindra, “in case the voice comes back.”',
    spot: [10.8, -0.05, 0],
    tapSound: 'lava',
    fact: {
      name: 'A volcano world',
      what: 'Cindra is made up, but Io is real. It is a moon of Jupiter, and the most volcanic place we know of.',
      special: 'Io has hundreds of volcanoes. Some throw their plumes hundreds of kilometres high.',
    },
  },
]

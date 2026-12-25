import type { Values } from '@/engine/render/types'
import { clamp, ease, mix3 } from '@/engine/tools/math'
import type { Friend } from '@/places/types'
import { ROCKS } from './positions'

export const friends = ({ uA, uB }: Values): Friend[] => {
  const [shut, , , aside] = uA as number[]
  const tall = (uB as number[])[3] > 0.5
  return ROCKS[tall ? 'tall' : 'wide'].map((rock, i) => {
    // one rock after another, a little later each time
    const moved = (amount: number) => ease(0, 1, clamp(amount * 1.4 - 0.1 * i))
    const spot = mix3(mix3(rock.asleep, rock.wall, moved(shut)), rock.aside, moved(aside))
    return { key: `rock${i}`, label: 'A big rock', spot, radius: rock.size }
  })
}

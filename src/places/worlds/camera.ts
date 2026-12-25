import { cam } from '@/engine/tools/camera'
import { clamp, ease, mix } from '@/engine/tools/math'
import { since } from '@/engine/tools/reactions'
import type { Camera } from '@/places/types'
import { actsAt, voiceAt } from './acting'
import { WORLDS } from './worlds'

export const camera: Camera = (p, s) => {
  const { time, tall, visit, world, worldAt } = s

  // Flying past: the camera rests at each world, then moves on to the next.
  const rests = tall ? [0, 5.4, 10.8] : [0.35, 5.65, 11.0]
  const part = clamp((p - 0.2) / 0.6) * 2
  const leg = Math.min(1, Math.floor(part))
  const x = mix(rests[leg], rests[leg + 1], ease(0.28, 0.72, part - leg))

  // Visiting: worldAt slides between the worlds, and everything about the view slides with it.
  const from = Math.min(1, Math.floor(worldAt))
  const slide = (values: number[]) => mix(values[from], values[from + 1], worldAt - from)
  const middleX = slide(WORLDS.map((w) => w.spot[0]))
  const middleY = slide(WORLDS.map((w) => w.spot[1]))
  const stepBack = Math.sin((worldAt - from) * Math.PI) * 1.6
  const near = {
    x: middleX + (tall ? 0.15 : slide([0.15, -0.5, 0.15])),
    y: middleY + 0.3,
    z: (tall ? 9.4 : slide([4.6, 6.2, 4.6])) + stepBack,
    lookX: middleX + (tall ? 0 : slide([-0.28, -0.95, -0.28])),
    lookY: middleY - (tall ? 0.5 : 0.12),
  }

  // While you visit, a world keeps acting.
  const acts = actsAt(p).map((act, i) =>
    mix(act, i === world ? 0.55 + 0.45 * Math.sin(time * 1.7) ** 2 : 0, visit),
  )
  const shake = acts[1] * 0.03
  const [voiceX, voiceY] = voiceAt(p)
  const age = since(s, 'world')

  return cam(
    s,
    [
      mix(x, near.x, visit) + Math.sin(time * 41) * shake,
      mix(0.5, near.y, visit) + Math.sin(time * 47) * shake,
      mix(tall ? 12.5 : 6.6, near.z, visit),
    ],
    [mix(x, near.lookX, visit), mix(tall ? -0.35 : -0.05, near.lookY, visit), 0],
    1.5,
    {
      uA: [voiceX, ...s.tip],
      uB: [
        ...s.spin.map((turn, i) => turn + 0.1 * Math.sin(time * 0.55 + i * 2)),
        age < 2.4 ? (s.met + 1) * 10 + age : 0,
      ],
      uC: [...acts, visit > 0.5 ? -99 : voiceY],
    },
    0.5,
  )
}

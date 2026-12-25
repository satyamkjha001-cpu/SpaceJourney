import { clamp, ease, mix } from '@/engine/tools/math'
import { cam } from '@/engine/tools/camera'
import { cheer, wake } from '@/engine/tools/reactions'
import type { Camera } from '@/places/types'

export const camera: Camera = (p, s) => {
  const T = s.time,
    heat = ease(0.27, 0.5, p),
    crack = clamp((p - 0.66) / 0.16),
    shine = ease(0.66, 0.78, p),
    fear = p > 0.24 && p < 0.6 ? 1 : 0,
    come = ease(-0.02, 0.25, p),
    q = cheer(s, 'ember', 6.2832),
    w = s.tall ? 1.7 : 1
  const x = mix(3.6, 0, come) + Math.sin(T * 0.9) * 0.1,
    y = mix(3.3, 0.3, come) + Math.sin(T * 1.3) * 0.09 + Math.sin(clamp((p - 0.66) / 0.2) * Math.PI) * 0.55,
    j = heat * (1 - shine) * 0.035
  return cam(
    s,
    [
      Math.sin(T * 41) * j,
      Math.sin(T * 47) * j,
      (8.8 - 1.5 * heat + 0.7 * shine - 0.8 * ease(0.84, 1, p)) * w,
    ],
    [s.tall ? 0.35 : 0.55, s.tall ? -0.75 : 0.12, 0],
    1.5,
    {
      uA: [heat, fear && T % 2.6 < 0.12 ? 0 : wake(s, 'ember', true), crack, fear],
      uB: [
        x,
        y,
        (1 - come) * -6.5 + Math.sin(T * 1.3) * 0.1 + fear * Math.sin(T * 19) * 0.025,
        mix(-0.95, -0.31, ease(0.3, 0.92, p)),
      ],
      uC: [q[0] + fear * heat * 0.02 * Math.sin(T * 23), q[2], q[1], q[3]],
    },
    0.7,
  )
}

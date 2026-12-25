import { between, ease } from '@/engine/tools/math'
import type { Acting } from '@/places/types'

/** The worlds act one after another: the ice world shivers, the storm world roars, the fire world whispers. */
export const actsAt = (p: number) => [
  ease(0.17, 0.23, p) * (1 - ease(0.36, 0.42, p)),
  ease(0.435, 0.465, p) * (1 - ease(0.55, 0.585, p)),
  ease(0.69, 0.74, p),
]

/** The small golden light that is the voice, passing each world: [across, up]. Far below the screen between flights. */
export const voiceAt = (p: number) => {
  const ice = (p - 0.13) / 0.17
  if (ice > 0 && ice < 1) return [-3.8 + 7.6 * ice, 1.35 + 0.35 * Math.sin(ice * 7)]
  const storm = (p - 0.42) / 0.18
  if (storm > 0 && storm < 1) return [1.6 + 7.6 * storm, -1.35 + 0.25 * Math.sin(storm * 8)]
  const fire = (p - 0.71) / 0.17
  if (fire > 0 && fire < 1) return [9.2 + 3.4 * fire ** 0.45, 1.9 + 0.5 * fire - 7 * fire ** 3]
  return [0, -99]
}

export const acting = (p: number): Acting => ({
  tremble: actsAt(p)[1] * 2.2,
  wave: between(0.15, 0.18, 0.24, 0.27, p),
})

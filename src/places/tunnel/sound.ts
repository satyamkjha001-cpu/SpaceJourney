import type { PlaceSound } from '@/places/types'

/** Cloud hush, one note for every lamp. */
export const sound: PlaceSound = (k) => {
  const a = k.air('pink', 'lowpass', 620, 0.4, 0.16)
  k.sway(a.g, 0.16, 0.05)
  let i = 0
  const S = [262, 294, 330, 392, 440, 523, 440, 392, 330, 294]
  k.every(0.62, 0.64, (t) => {
    const f = S[i++ % 10]
    k.note(t, f, { dur: 0.9, a: 0.004, v: 0.075, pan: i % 2 ? 0.35 : -0.35 })
    k.note(t, f * 4, { dur: 0.15, a: 0.002, v: 0.018 })
  })
}

import type { Band } from './band'
import { rnd } from './random'

/** The notes that chimes choose from. */
export const BELL = [523, 587, 659, 784, 880, 1047, 1175, 1319]

export const chime = (k: Band, t: number, f: number, v = 0.05, pan = 0) => {
  k.note(t, f, { dur: 1.8, v, pan })
  k.note(t, f * 2.76, { dur: 0.7, v: v * 0.3, pan })
}

export const crickets = (k: Band, v: number, a: number, b: number) => {
  for (const [f, pan] of [
    [4100, -0.6],
    [4550, 0.55],
  ]) {
    k.every(a, b, (t) => {
      const chirps = 2 + Math.floor(Math.random() * 3)
      for (let i = 0; i < chirps; i++)
        for (let j = 0; j < 3; j++) k.note(t + i * 0.22 + j * 0.032, f, { dur: 0.035, a: 0.006, v, pan })
    })
  }
}

export const breeze = (k: Band, f: number, v: number, rate = 0.11) => {
  const wind = k.air('pink', 'bandpass', f, 0.6, v)
  k.sway(wind.g, rate, v * 0.55)
  k.sway(wind.f, rate * 0.63, f * 0.4)
}

export const bubble = (k: Band, t: number, f: number, v: number, pan: number) =>
  k.note(t, f, { f1: f * 2.1, dur: 0.13, a: 0.01, v, pan })

export const wave = (k: Band, t: number, v: number, pan: number) => {
  const length = rnd(5.5, 7)
  const source = k.noise('pink')
  const filter = k.filt('lowpass', 260, 0.4)
  const gain = k.shaped(pan)
  filter.frequency.setValueAtTime(260, t)
  filter.frequency.exponentialRampToValueAtTime(4200, t + length * 0.38)
  filter.frequency.exponentialRampToValueAtTime(330, t + length)
  gain.gain.setValueAtTime(0, t)
  gain.gain.linearRampToValueAtTime(v, t + length * 0.36)
  gain.gain.linearRampToValueAtTime(0, t + length)
  source.connect(filter).connect(gain)
  source.start(t, Math.random() * 4)
  source.stop(t + length + 0.1)
}

/** The whale's song. */
export const song = (k: Band, t: number, v = 0.1) => {
  k.note(t, 210, { f1: 390, dur: 1.5, a: 0.3, v, vib: 6 })
  k.note(t + 1.3, 390, { f1: 170, dur: 1.9, a: 0.15, v: v * 0.8, vib: 8 })
}

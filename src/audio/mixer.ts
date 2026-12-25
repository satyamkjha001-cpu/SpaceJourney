import { PLACES } from '@/places'
import { Band } from './band'
import { makeNoises } from './noise'
import { makeOutput } from './output'
import { REACTIONS } from './reactions'

/** A place that should be heard now. */
export interface Heard {
  id: string
  /** 0 to 1 */
  loudness: number
  /** how far through the place we are, 0 to 1 */
  progress: number
}

/** All of ORBIT's sound. Nothing is downloaded: every wave and spark is made here from noise and simple tones. */
export function makeMixer(context: AudioContext, out: AudioNode = context.destination) {
  const { master, room } = makeOutput(context, out)
  const noises = makeNoises(context)
  const band = (gain: number) => new Band(context, noises, master, room, gain)

  const playing = new Map<string, Band>()
  const effects = band(1)
  const wind = band(1)
  const gust = wind.air('pink', 'bandpass', 500, 0.6, 0)
  const jet = wind.air('brown', 'lowpass', 700, 0.5, 0)
  const hiss = wind.air('pink', 'bandpass', 1300, 0.8, 0)
  wind.sway(jet.f, 9, 60)

  return {
    volume: master.gain,

    /** Fades places in and out. Any place that is not listed goes quiet. */
    play(heard: Heard[]) {
      for (const { id, loudness } of heard) {
        if (loudness <= 0.01 || playing.has(id)) continue
        const players = band(0)
        PLACES.find((place) => place.id === id)?.sound(players)
        playing.set(id, players)
      }
      for (const [id, players] of playing) {
        const now = heard.find((one) => one.id === id)
        const loudness = now?.loudness ?? 0
        players.set(
          players.bus.gain,
          loudness * (PLACES.find((place) => place.id === id)?.loudness ?? 1),
          0.22,
        )
        if (now && loudness > 0.01) {
          players.quietSince = 0
          players.move?.(now.progress)
        } else {
          players.quietSince ||= context.currentTime
          if (players.quietSince + 1.6 < context.currentTime) {
            players.stop()
            playing.delete(id)
          }
        }
      }
      for (const players of playing.values()) players.tick()
    },

    /** The rush of cloud during a join, 0 to 1 through it. */
    join(amount: number) {
      wind.set(gust.g, 0.42 * Math.sin(Math.PI * amount) ** 2)
      wind.set(gust.f, 350 + 900 * amount)
    },

    /** The rocket's engine, 0 to 1. */
    rocket(amount: number) {
      wind.set(jet.g, 0.16 * amount, 0.3)
      wind.set(hiss.g, 0.022 * amount, 0.3)
    },

    react(name: string) {
      REACTIONS[name]?.(effects, context.currentTime + 0.01)
    },
  }
}

export type Mixer = ReturnType<typeof makeMixer>

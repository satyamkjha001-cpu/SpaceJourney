/** Everything a camera may need to know: the time, the pointer, and what visitors have done. */
export interface SceneState {
  /** seconds since the story began */
  time: number
  /** a phone-shaped screen */
  tall: boolean
  /** the pointer, -1 to 1 from the middle, smoothed */
  mx: number
  my: number
  /** where friends look: at the pointer */
  look: number[]
  /** when each friend was last tapped */
  hit: Record<string, number>
  /** which star, rock or world was tapped */
  star: number
  rock: number
  met: number
  /** 0 to 1: how close you are to the world you are visiting */
  visit: number
  world: number
  /** follows `world` smoothly, so the camera flies between worlds */
  worldAt: number
  spin: number[]
  tip: number[]
  /** the friend with no shape: 0 ball, 1 cube, 2 ring */
  shape: number
  turn: number[]
  poke: number
  /** Pip's wave at the end, and the turn back to the telescope */
  wave: number
  back: number
}

export const newScene = (): SceneState => ({
  time: 0,
  tall: false,
  mx: 0,
  my: 0,
  look: [0, 0],
  hit: {},
  star: 0,
  rock: 0,
  met: 0,
  visit: 0,
  world: 0,
  worldAt: 0,
  spin: [0, 0, 0],
  tip: [0, 0, 0],
  shape: 0,
  turn: [0, 0],
  poke: 0,
  wave: 0,
  back: 0,
})

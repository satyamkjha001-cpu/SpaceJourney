import type { Elements } from './elements'
import type { Values } from './render/types'
import { ROUTE, type Stop } from './route'
import { onScreen } from './tools/camera'

const NO_CAMERA: Values = { uT: 0, uA: [0, 0, 0, 1], uB: [0, 0, 0, 0], uC: [0, 0, 0, 0] }

/** Who can be tapped in each place, for the buttons. */
export const FRIEND_BUTTONS = Object.fromEntries(
  ROUTE.map(({ id, friends }) => [
    id,
    (friends?.(NO_CAMERA) ?? []).map(({ key, label }) => ({ key, label })),
  ]),
)

/** Big enough for a thumb, however small the friend. */
const SMALLEST = 56

function hide(button: HTMLElement | null) {
  if (button && button.style.display !== 'none') button.style.display = 'none'
}

/** Each friend has an unseen round button that follows it, so taps, clicks and the keyboard all reach it. */
export function followFriends(
  elements: Elements,
  stop: Stop | null,
  camera: Values,
  width: number,
  height: number,
) {
  for (const id in FRIEND_BUTTONS) if (id !== stop?.id) elements.places[id].friends.forEach(hide)
  stop?.friends?.(camera).forEach(({ spot, radius }, i) => {
    const button = elements.places[stop.id].friends[i]
    if (!button) return
    const { x, y, radius: r } = onScreen(camera, spot, radius, width, height)
    if (x < -r || x > width + r || y < -r || y > height + r) return hide(button)
    const size = Math.max(r * 2, SMALLEST)
    button.style.display = 'block'
    button.style.width = button.style.height = `${size}px`
    button.style.transform = `translate(${x - size / 2}px,${y - size / 2}px)`
  })
}

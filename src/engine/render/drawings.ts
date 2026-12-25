import type { Place } from '@/places/types'
import join from './glsl/join.glsl?raw'
import sceneMain from './glsl/scene-main.glsl?raw'
import ship from './glsl/ship.glsl?raw'
import sky from './glsl/sky.glsl?raw'
import toy from './glsl/toy.glsl?raw'
import type { DrawingCode } from './types'

const ROOM =
  'vec3 D[34];vec4 M4[16];vec3 gR;void fan(int o,int n){for(int i=0;i<n;i++)D[o+i]=dirn(float(i),float(n));}\n'
const NO_SETUP = 'void setup(){}\n'
const NOTHING_OVER = 'vec3 over(vec3 ro,vec3 rd,float t,vec2 uv){return vec3(0);}\n'

/** Puts a toy place's own code between the shared parts. */
function toyDrawing(glsl: string, far = 40, steps = 84) {
  const over = glsl.includes('vec3 over(') ? '' : NOTHING_OVER
  const setup = glsl.includes('void setup') ? '' : NO_SETUP
  const main = sceneMain.replace('STEPS', String(steps)).replaceAll('FAR', String(far))
  return sky + toy + ROOM + glsl + over + setup + main
}

/** Every drawing the story needs: one for each place, the joins, and the rocket. */
export function buildDrawings(places: Place[]) {
  const drawings: Record<string, DrawingCode> = {}
  for (const { id, drawing } of places) {
    if (drawing.kind === 'same') continue
    const code =
      drawing.kind === 'toy' ? toyDrawing(drawing.glsl, drawing.far, drawing.steps) : sky + drawing.glsl
    drawings[id] = { code, sharpness: drawing.sharpness ?? 1 }
  }
  drawings.join = { code: sky + join, sharpness: 1 }
  drawings.ship = { code: sky + ship, sharpness: 1 }
  return drawings
}

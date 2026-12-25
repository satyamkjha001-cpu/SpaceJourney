import { noiseVolume, VOLUME_SIZE } from './noise-volume'
import { Picture } from './picture'
import { Program } from './program'
import { Quality } from './quality'
import type { DrawingCode, Values, View } from './types'

/**
 * Draws one or two places, joins them, and flies the rocket over the top.
 * `Renderer.create` returns null when a device cannot run it.
 */
export class Renderer {
  dead = false
  /** called once if the 3D stops working */
  onLost: (() => void) | null = null

  private canvas: HTMLCanvasElement
  private gl: WebGL2RenderingContext
  private drawings: Record<string, DrawingCode>
  private parallel: KHR_parallel_shader_compile | null
  private programs: Record<string, Program> = {}
  private building: Set<string>
  private pictures: Picture[]
  private quality = new Quality()

  static create(canvas: HTMLCanvasElement, drawings: Record<string, DrawingCode>) {
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      powerPreference: 'high-performance',
      failIfMajorPerformanceCaveat: true,
    })
    return gl && new Renderer(canvas, gl, drawings)
  }

  private constructor(
    canvas: HTMLCanvasElement,
    gl: WebGL2RenderingContext,
    drawings: Record<string, DrawingCode>,
  ) {
    this.canvas = canvas
    this.gl = gl
    this.drawings = drawings
    this.parallel = gl.getExtension('KHR_parallel_shader_compile')
    for (const name in drawings) this.programs[name] = new Program(gl, drawings[name].code)
    this.building = new Set(Object.keys(drawings))

    // one triangle that covers the whole screen
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_3D, gl.createTexture())
    gl.texImage3D(
      gl.TEXTURE_3D,
      0,
      gl.R16F,
      VOLUME_SIZE,
      VOLUME_SIZE,
      VOLUME_SIZE,
      0,
      gl.RED,
      gl.FLOAT,
      noiseVolume(),
    )
    gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

    this.pictures = [new Picture(gl, 2), new Picture(gl, 3)]
    canvas.addEventListener('webglcontextlost', this.onContextLost)
  }

  private onContextLost = (event: Event) => {
    event.preventDefault()
    this.fail()
  }

  fail(why?: unknown) {
    if (this.dead) return
    this.dead = true
    if (why) console.warn('3D unavailable', why)
    this.onLost?.()
  }

  /** How much of the drawing code is ready, 0 to 1. */
  progress() {
    for (const name of this.building) {
      if (!this.programs[name].isBuilt(this.parallel)) continue
      this.building.delete(name)
      const problem = this.programs[name].problem()
      if (problem !== null) {
        this.fail(`${name} ${problem}`)
        return 1
      }
      if (!this.parallel) break // one at a time, so the loading bar can move
    }
    return 1 - this.building.size / Object.keys(this.programs).length
  }

  /** Draws a place once, very small, so that its first real frame is not slow. */
  warm([name, values]: View) {
    this.paint(this.pictures[0], 90, 60, [name, values], 1)
    this.gl.finish()
  }

  warmShared() {
    this.programs.join.draw(90, 60, { uMix: 0 })
    this.programs.ship.draw(90, 60, { uT: 0, uP: [0, 0, 0.2, 0], uR: [0, 0, 0, 0], uF: [0, 0, 0, 0] })
  }

  private paint(picture: Picture, width: number, height: number, [name, values]: View, softness: number) {
    const scale = this.quality.scale * softness * this.drawings[name].sharpness
    const w = Math.max(2, Math.round(width * scale))
    const h = Math.max(2, Math.round(height * scale))
    picture.use(w, h)
    this.programs[name].draw(w, h, values)
  }

  frame(width: number, height: number, from: View, to: View | null, join: Values, rocket: Values) {
    if (this.dead) return
    const { canvas, gl, programs } = this
    const ratio = Math.min(devicePixelRatio || 1, 1.5) * (this.quality.scale < 0.75 ? 0.8 : 1)
    const w = Math.round(width * ratio)
    const h = Math.round(height * ratio)
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
    gl.disable(gl.BLEND)
    // During a join both places are drawn, so each may be a little softer.
    this.paint(this.pictures[0], width, height, from, to ? 0.8 : 1)
    if (to) this.paint(this.pictures[1], width, height, to, 0.8)
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    const uT = from[1].uT
    programs.join.draw(w, h, { uT, ...join })
    this.drawRocket(w, h, { uT, ...rocket })
  }

  /** Only the square around the rocket is drawn. */
  private drawRocket(w: number, h: number, values: Values) {
    const [across, up, size] = values.uP as number[]
    if (size <= 0.002) return
    const { gl } = this
    const reach = size * 2.35 * h
    const left = Math.floor(w / 2 + across * h - reach)
    const bottom = Math.floor(h / 2 + up * h - reach)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.enable(gl.SCISSOR_TEST)
    gl.scissor(left, bottom, Math.ceil(2 * reach), Math.ceil(2 * reach))
    this.programs.ship.draw(w, h, values)
    gl.disable(gl.SCISSOR_TEST)
  }

  /** Tell it how long the last frame took, and it adjusts the picture quality. */
  pace(ms: number) {
    if (!this.quality.measure(ms)) this.fail('too slow')
  }

  destroy() {
    this.onLost = null
    this.dead = true
    this.canvas.removeEventListener('webglcontextlost', this.onContextLost)
    this.gl.getExtension('WEBGL_lose_context')?.loseContext()
    this.canvas.remove()
  }
}

import type { Values } from './types'

const VERTEX = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0,1);}'
/** which texture slot each picture is in */
const SLOTS = { uVol: 1, uS0: 2, uS1: 3 }

function compile(gl: WebGL2RenderingContext, type: number, code: string) {
  const shader = gl.createShader(type)!
  gl.shaderSource(shader, code)
  gl.compileShader(shader)
  return shader
}

/** One drawing on the graphics card. It starts building at once and is ready a little later. */
export class Program {
  private gl: WebGL2RenderingContext
  private program: WebGLProgram
  private locations: Record<string, WebGLUniformLocation | null> = {}
  private started = false

  constructor(gl: WebGL2RenderingContext, code: string) {
    this.gl = gl
    this.program = gl.createProgram()
    gl.attachShader(this.program, compile(gl, gl.VERTEX_SHADER, VERTEX))
    gl.attachShader(this.program, compile(gl, gl.FRAGMENT_SHADER, code))
    gl.bindAttribLocation(this.program, 0, 'a')
    gl.linkProgram(this.program)
  }

  /** Asks without waiting, on browsers that can build in the background. */
  isBuilt(parallel: KHR_parallel_shader_compile | null) {
    return !parallel || Boolean(this.gl.getProgramParameter(this.program, parallel.COMPLETION_STATUS_KHR))
  }

  /** What went wrong, or null when all is well. */
  problem() {
    const { gl, program } = this
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) return null
    return (gl.getAttachedShaders(program) ?? []).map((shader) => gl.getShaderInfoLog(shader)).join('\n')
  }

  private location(name: string) {
    if (!(name in this.locations)) this.locations[name] = this.gl.getUniformLocation(this.program, name)
    return this.locations[name]
  }

  /** Fills the current target with this drawing. */
  draw(width: number, height: number, values: Values) {
    const { gl } = this
    gl.viewport(0, 0, width, height)
    gl.useProgram(this.program)
    if (!this.started) {
      this.started = true
      for (const [name, slot] of Object.entries(SLOTS)) gl.uniform1i(this.location(name), slot)
    }
    gl.uniform2f(this.location('uRes'), width, height)
    for (const [name, value] of Object.entries(values)) {
      const location = this.location(name)
      if (!location) continue
      if (typeof value === 'number') gl.uniform1f(location, value)
      else if (value.length === 2) gl.uniform2fv(location, value)
      else if (value.length === 3) gl.uniform3fv(location, value)
      else gl.uniform4fv(location, value)
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}

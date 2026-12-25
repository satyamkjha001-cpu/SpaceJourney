/** An off-screen picture that a place is drawn into before the join blends two of them. */
export class Picture {
  private gl: WebGL2RenderingContext
  private slot: number
  private texture: WebGLTexture
  private frame: WebGLFramebuffer
  private width = 0
  private height = 0

  constructor(gl: WebGL2RenderingContext, slot: number) {
    this.gl = gl
    this.slot = slot
    this.texture = gl.createTexture()
    this.frame = gl.createFramebuffer()
    gl.activeTexture(gl.TEXTURE0 + slot)
    gl.bindTexture(gl.TEXTURE_2D, this.texture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT)
  }

  /** Makes this picture the thing that is drawn on, at the given size. */
  use(width: number, height: number) {
    const { gl } = this
    gl.activeTexture(gl.TEXTURE0 + this.slot)
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.frame)
    if (this.width === width && this.height === height) return
    this.width = width
    this.height = height
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.texture, 0)
  }
}

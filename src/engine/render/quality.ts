const LOWEST = 0.5

/** Keeps the story smooth: draws fewer dots on slow devices, and more again when there is time to spare. */
export class Quality {
  scale = 1
  private highest = 1.25
  private slowFrames = 0
  private fastFrames = 0

  /** Tell it how long the last frame took. Returns false when the device cannot keep up at all. */
  measure(ms: number) {
    if (ms > 200) return true
    this.slowFrames = ms > 24 ? this.slowFrames + 1 : Math.max(0, this.slowFrames - 0.5)
    this.fastFrames = ms < 18.5 ? this.fastFrames + 1 : 0
    if (this.slowFrames > 10) {
      this.slowFrames = 0
      if (this.scale <= LOWEST + 0.01) return ms <= 80
      this.scale = Math.max(LOWEST, this.scale * 0.82)
      this.highest = this.scale
    } else if (this.fastFrames > 120 && this.scale < this.highest) {
      this.fastFrames = 0
      this.scale = Math.min(this.highest, this.scale * 1.15)
    }
    return true
  }
}

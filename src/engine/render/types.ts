/** Numbers handed to a drawing, by name. */
export type Values = Record<string, number | number[]>

/** What every camera returns. uA, uB and uC mean something different in each place; its shader.glsl explains them. */
export interface CameraValues extends Values {
  uRo: number[]
  uTa: number[]
  uZoom: number
}

/** A drawing and its numbers. */
export type View = [drawing: string, values: Values]

export interface DrawingCode {
  code: string
  /** below 1 draws it a little softer, for drawings that take long */
  sharpness: number
}

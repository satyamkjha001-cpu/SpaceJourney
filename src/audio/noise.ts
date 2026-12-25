export type NoiseKind = 'white' | 'pink' | 'brown'

/** Five seconds of noise. Its end melts into its start, so it loops without a click. */
function noise(context: AudioContext, kind: NoiseKind) {
  const rate = context.sampleRate
  const length = Math.floor(rate * 5)
  const overlap = Math.floor(rate * 0.5)
  const raw = new Float32Array(length + overlap)
  let [a, b, c] = [0, 0, 0]
  for (let i = 0; i < raw.length; i++) {
    const white = Math.random() * 2 - 1
    if (kind === 'white') raw[i] = white * 0.5
    else if (kind === 'brown') {
      a = (a + 0.02 * white) / 1.02
      raw[i] = a * 3.2
    } else {
      a = 0.99765 * a + white * 0.099
      b = 0.963 * b + white * 0.2965
      c = 0.57 * c + white * 1.0527
      raw[i] = (a + b + c + white * 0.1848) * 0.16
    }
  }
  const mean = raw.reduce((sum, x) => sum + x, 0) / raw.length
  const buffer = context.createBuffer(1, length, rate)
  const out = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) {
    const x = raw[i] - mean
    out[i] =
      i < overlap ? x * Math.sqrt(i / overlap) + (raw[length + i] - mean) * Math.sqrt(1 - i / overlap) : x
  }
  return buffer
}

export type Noises = Record<NoiseKind, AudioBuffer>

export const makeNoises = (context: AudioContext): Noises => ({
  white: noise(context, 'white'),
  pink: noise(context, 'pink'),
  brown: noise(context, 'brown'),
})

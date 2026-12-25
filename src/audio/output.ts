/** Where all sound ends up: a soft limit, so nothing is ever too loud, and a room that echoes a little. */
export function makeOutput(context: AudioContext, out: AudioNode) {
  const master = context.createGain()
  const rumbleCut = context.createBiquadFilter()
  rumbleCut.type = 'highpass'
  rumbleCut.frequency.value = 38
  rumbleCut.Q.value = 0.5
  const limit = context.createDynamicsCompressor()
  limit.threshold.value = -14
  limit.ratio.value = 6
  limit.attack.value = 0.004
  limit.release.value = 0.25
  master.connect(rumbleCut).connect(limit).connect(out)

  const length = Math.floor(context.sampleRate * 2.2)
  const echo = context.createBuffer(2, length, context.sampleRate)
  for (const side of [0, 1]) {
    const data = echo.getChannelData(side)
    let soft = 0
    for (let i = 0; i < length; i++) {
      soft += (Math.random() * 2 - 1 - soft) * 0.35
      data[i] = soft * Math.pow(1 - i / length, 3.2)
    }
  }
  const room = context.createConvolver()
  room.buffer = echo
  const wet = context.createGain()
  wet.gain.value = 0.5
  room.connect(wet).connect(master)
  return { master, room }
}

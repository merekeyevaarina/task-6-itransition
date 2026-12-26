export function noteFrequency(note: number): number {
  return 440 * 2 ** ((note - 69) / 12);
}

function envelope(
  output: AudioNode,
  at: number,
  length: number,
  volume: number,
  attack: number,
): GainNode {
  const gain = output.context.createGain();
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  gain.connect(output);
  return gain;
}

export function playTone(
  output: AudioNode,
  wave: OscillatorType,
  frequency: number,
  at: number,
  length: number,
  volume: number,
  attack = 0.01,
  endFrequency = frequency,
): void {
  const oscillator = output.context.createOscillator();
  oscillator.type = wave;
  oscillator.frequency.setValueAtTime(frequency, at);
  oscillator.frequency.exponentialRampToValueAtTime(endFrequency, at + length);
  oscillator.connect(envelope(output, at, length, volume, attack));
  oscillator.start(at);
  oscillator.stop(at + length);
}

export function playNoise(
  output: AudioNode,
  type: BiquadFilterType,
  from: number,
  to: number,
  at: number,
  length: number,
  volume: number,
  attack = 0.01,
): void {
  const context = output.context;
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * length), context.sampleRate);
  const data = buffer.getChannelData(0);
  let state = 1;
  for (let index = 0; index < data.length; index++) {
    state = (state * 48271) % 2147483647;
    data[index] = state / 1073741823.5 - 1;
  }

  const source = context.createBufferSource();
  source.buffer = buffer;
  const filter = context.createBiquadFilter();
  filter.type = type;
  filter.frequency.setValueAtTime(from, at);
  filter.frequency.exponentialRampToValueAtTime(to, at + length);
  source.connect(filter).connect(envelope(output, at, length, volume, attack));
  source.start(at);
}

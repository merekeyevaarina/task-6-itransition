import { MASTER_VOLUME } from "@/config/player";
import type { Soundtrack } from "@/types/trailer";
import { noteFrequency, playNoise, playTone } from "./instruments";

export function playSoundtrack(
  context: AudioContext,
  { tempo, root, scale, melody, wave }: Soundtrack,
  cuts: number[],
  total: number,
  muted: boolean,
) {
  const master = context.createGain();
  const limiter = context.createDynamicsCompressor();
  master.gain.value = muted ? 0 : MASTER_VOLUME;
  master.connect(limiter).connect(context.destination);

  const start = context.currentTime + 0.05;
  const beat = 60 / tempo;
  const finale = cuts.at(-1) ?? 0;

  scale.slice(0, 3).forEach((step) => {
    playTone(master, "sawtooth", noteFrequency(root + 12 + step), start, total, 0.05, total * 0.5);
  });

  for (let index = 0; index * beat < finale; index++) {
    const at = start + index * beat;
    playTone(master, "sine", 120, at, 0.25, 0.6, 0.005, 42);
    playTone(master, wave, noteFrequency(root), at, beat * 0.8, 0.12);
    playNoise(master, "highpass", 7000, 7000, at + beat / 2, 0.06, 0.08);
  }

  for (let index = 0; (index * beat) / 2 < finale; index++) {
    const note = root + 24 + melody[index % melody.length];
    playTone(master, "triangle", noteFrequency(note), start + (index * beat) / 2, beat * 0.45, 0.14);
  }

  cuts.slice(1).forEach((cut) => {
    playTone(master, "sine", 80, start + cut, 0.9, 0.8, 0.005, 28);
    playNoise(master, "lowpass", 900, 80, start + cut, 0.8, 0.35);
  });

  const riser = Math.min(1.4, finale);
  playNoise(master, "bandpass", 200, 6000, start + finale - riser, riser, 0.3, riser * 0.9);

  scale.forEach((step) => {
    playTone(master, wave, noteFrequency(root + 24 + step), start + finale, total - finale, 0.08, 0.05);
  });

  return {
    setMuted(value: boolean) {
      master.gain.value = value ? 0 : MASTER_VOLUME;
    },
    stop() {
      master.disconnect();
    },
  };
}

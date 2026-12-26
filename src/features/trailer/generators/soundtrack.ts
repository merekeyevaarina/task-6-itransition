import { ROOT_NOTES, SCALES, TEMPO } from "@/config/trailer";
import { pick, randomInteger } from "@/lib/random/stream";
import type { Random } from "@/types/generator";
import type { Soundtrack } from "@/types/trailer";

const WAVES = ["sawtooth", "square", "triangle"] as const;
const MELODY_LENGTH = 8;

export function generateSoundtrack(random: Random): Soundtrack {
  const scale = [...pick(random, SCALES)];

  return {
    tempo: randomInteger(random, TEMPO.min, TEMPO.max),
    root: pick(random, ROOT_NOTES),
    scale,
    melody: Array.from({ length: MELODY_LENGTH }, () => pick(random, scale)),
    wave: pick(random, WAVES),
  };
}

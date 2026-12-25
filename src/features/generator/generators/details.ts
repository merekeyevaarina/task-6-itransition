import { YEAR_RANGE } from "@/config/generator";
import { pick, randomInteger } from "@/lib/random/stream";
import type { MovieContext } from "@/types/generator";

export function generateYear({ createStream }: MovieContext): number {
  return randomInteger(createStream("year"), YEAR_RANGE.min, YEAR_RANGE.max);
}

export function generateGenre({ dictionary, createStream }: MovieContext): string {
  return pick(createStream("genre"), dictionary.genres);
}

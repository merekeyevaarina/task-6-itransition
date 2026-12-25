import { randomCount } from "@/lib/random/stream";
import type { MovieContext } from "@/types/generator";

export function generateLikes({ createStream }: MovieContext, average: number): number {
  return randomCount(createStream("likes"), average);
}

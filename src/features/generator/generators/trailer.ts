import type { MovieContext } from "@/types/generator";

export function generateTrailerSeed({ createStream }: MovieContext): string {
  return (createStream("trailer").int32() >>> 0).toString(16).padStart(8, "0");
}

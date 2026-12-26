import type { MovieContext } from "@/types/generator";
import type { Poster } from "@/types/movies";

export function generatePoster({ createStream }: MovieContext): Poster {
  const value = createStream("trailer").int32() >>> 0;
  const fromHue = value % 360;

  return {
    angle: value % 180,
    fromHue,
    toHue: (fromHue + 40 + (value % 120)) % 360,
  };
}

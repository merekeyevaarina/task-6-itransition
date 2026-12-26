import type { Poster } from "@/types/movies";

export function posterBackground({ angle, fromHue, toHue }: Poster): string {
  return `linear-gradient(${angle}deg, hsl(${fromHue} 55% 28%), hsl(${toHue} 60% 12%))`;
}

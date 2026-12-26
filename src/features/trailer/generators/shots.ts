import { CLIP_LIBRARY } from "@/config/clips";
import { CLIP_START, OUTSIDE_SHOTS, PLAYBACK_SPEED, ZOOM } from "@/config/trailer";
import { pick, randomBetween, shuffle } from "@/lib/random/stream";
import type { Random } from "@/types/generator";
import type { Grade, Shot } from "@/types/trailer";

const GRADES: readonly Grade[] = [
  { color: "#ff9a3c", blend: "soft-light", strength: 0.55 },
  { color: "#1f6fff", blend: "soft-light", strength: 0.6 },
  { color: "#0f8f8a", blend: "multiply", strength: 0.35 },
  { color: "#7a2cff", blend: "soft-light", strength: 0.45 },
  { color: "#c8a165", blend: "color", strength: 0.4 },
  { color: "#808080", blend: "saturation", strength: 0.75 },
  { color: "#3a0d0d", blend: "screen", strength: 0.3 },
  { color: "#000000", blend: "multiply", strength: 0 },
];

export function chooseClips(random: Random, themes: readonly string[], count: number): string[] {
  const library = Object.entries(CLIP_LIBRARY);
  const clipsWhere = (matches: boolean) =>
    library.flatMap(([theme, clips]): readonly string[] => themes.includes(theme) === matches ? clips : []);
  const [finale, ...own] = shuffle(random, clipsWhere(true)).slice(0, count - OUTSIDE_SHOTS);
  const other = shuffle(random, clipsWhere(false)).slice(0, OUTSIDE_SHOTS);

  return [...shuffle(random, [...own, ...other]), finale];
}

export function createShot(random: Random, clip: string): Shot {
  const zoom = [randomBetween(random, ZOOM.min, ZOOM.max), 1];

  return {
    clip,
    start: randomBetween(random, CLIP_START.min, CLIP_START.max),
    speed: randomBetween(random, PLAYBACK_SPEED.min, PLAYBACK_SPEED.max),
    zoomFrom: pick(random, zoom),
    zoomTo: randomBetween(random, ZOOM.min, ZOOM.max),
    panX: randomBetween(random, -1, 1),
    panY: randomBetween(random, -1, 1),
    grade: pick(random, GRADES),
  };
}

import type { PRNG } from "seedrandom";
import {
  CLIP_COUNT,
  SHOTS_MAX,
  SHOTS_MIN,
  TRAILER_ACTOR_SECONDS,
  TRAILER_INTRO_SECONDS,
  TRAILER_SECONDS_MAX,
  TRAILER_SECONDS_MIN,
  TRAILER_TITLE_SECONDS,
} from "@/lib/config";
import type { LocaleData } from "@/types/localeData";
import type { Movie } from "@/types/movie";
import type {
  ShotFilter,
  TextAnimation,
  Trailer,
  Transition,
} from "@/types/trailer";

const FILTERS: ShotFilter[] = ["cold", "warm", "noir", "vivid", "faded"];
const TRANSITIONS: Transition[] = ["fade", "flash", "slide", "zoom"];
const ANIMATIONS: TextAnimation[] = ["fade", "slide", "zoom", "letters"];
const SCALES = [
  [0, 3, 5, 7, 10],
  [0, 2, 4, 7, 9],
  [0, 2, 3, 7, 8],
];
const NOTE_COUNT = 8;

const integer = (stream: PRNG, min: number, max: number) =>
  min + Math.floor(stream() * (max - min + 1));

const pick = <T>(stream: PRNG, items: T[]) =>
  items[integer(stream, 0, items.length - 1)];

const between = (stream: PRNG, min: number, max: number) =>
  integer(stream, min * 100, max * 100) / 100;

const round = (value: number) => Math.round(value * 100) / 100;

export function shuffleClips(stream: PRNG): number[] {
  const clips = Array.from({ length: CLIP_COUNT }, (_, clip) => clip);

  for (let last = clips.length - 1; last > 0; last--) {
    const other = integer(stream, 0, last);
    [clips[last], clips[other]] = [clips[other], clips[last]];
  }

  return clips;
}

export function generateTrailer(
  stream: PRNG,
  { title, actors }: Pick<Movie, "title" | "actors">,
  clips: number[],
  { taglines, starringLabels }: LocaleData["trailer"],
): Trailer {
  const shotCount = integer(stream, SHOTS_MIN, SHOTS_MAX);
  const textSeconds =
    TRAILER_INTRO_SECONDS + TRAILER_ACTOR_SECONDS + TRAILER_TITLE_SECONDS;
  const total = between(stream, TRAILER_SECONDS_MIN, TRAILER_SECONDS_MAX);
  const shotSeconds =
    Math.floor(((total - textSeconds) / shotCount) * 100) / 100;

  const text = (value: string, duration: number) => ({
    text: value,
    animation: pick(stream, ANIMATIONS),
    duration,
  });

  const intro = text(pick(stream, taglines), TRAILER_INTRO_SECONDS);
  const shots = clips.slice(0, shotCount).map((clip) => ({
    clip,
    start: between(stream, 0, 1),
    filter: pick(stream, FILTERS),
    zoom: between(stream, 1, 1.3),
    speed: between(stream, 0.8, 1.25),
    duration: shotSeconds,
  }));
  const transitions = shots.map(() => pick(stream, TRANSITIONS));
  const actor = {
    label: pick(stream, starringLabels),
    ...text(pick(stream, actors), TRAILER_ACTOR_SECONDS),
  };
  const movieTitle = text(title, TRAILER_TITLE_SECONDS);

  const root = integer(stream, 40, 55);
  const scale = pick(stream, SCALES);
  const notes = Array.from(
    { length: NOTE_COUNT },
    () => root + pick(stream, scale),
  );
  const shotsEnd = TRAILER_INTRO_SECONDS + shotCount * shotSeconds;

  return {
    duration: round(textSeconds + shotCount * shotSeconds),
    intro,
    shots,
    transitions,
    actor,
    title: movieTitle,
    music: {
      tempo: integer(stream, 70, 140),
      notes,
      hits: [
        ...shots.map((_, shot) =>
          round(TRAILER_INTRO_SECONDS + shot * shotSeconds),
        ),
        round(shotsEnd + TRAILER_ACTOR_SECONDS),
      ],
    },
  };
}

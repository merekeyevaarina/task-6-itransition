import { SHOT_DURATION } from "@/config/trailer";
import { pick, randomBetween, shuffle } from "@/lib/random/stream";
import type { MovieContext, Random } from "@/types/generator";
import type { Caption, Trailer, TrailerStory, TrailerStyle } from "@/types/trailer";
import { chooseClips, createShot } from "./shots";
import { generateSoundtrack } from "./soundtrack";

const TRANSITIONS = ["fade", "flash", "dip", "slide", "zoom", "wipe"] as const;
const ANIMATIONS = ["rise", "type", "grow", "slide", "spread", "flicker"] as const;
const POSITIONS = ["center", "top", "bottom", "left"] as const;
const STYLES: readonly TrailerStyle[] = [
  { font: "poster", color: "#ffffff", accent: "#ffcc33" },
  { font: "serif", color: "#f6ead2", accent: "#d9a44a" },
  { font: "modern", color: "#ffffff", accent: "#4db2ff" },
  { font: "mono", color: "#d8fff0", accent: "#38e0a0" },
  { font: "rounded", color: "#ffffff", accent: "#ff5d73" },
  { font: "poster", color: "#ffe9e4", accent: "#ff4a36" },
];

type CaptionText = Pick<Caption, "text" | "subtitle"> | null;

function caption(random: Random, content: CaptionText): Caption | null {
  if (!content) return null;
  return {
    ...content,
    animation: pick(random, ANIMATIONS),
    position: pick(random, POSITIONS),
  };
}

function middleCaptions(
  random: Random,
  { dictionary }: MovieContext,
  { leadActor, genre }: TrailerStory,
): CaptionText[] {
  const { taglines, presents } = dictionary.trailer;
  const captions: CaptionText[] = [
    { text: pick(random, taglines), subtitle: "" },
    { text: leadActor, subtitle: pick(random, presents) },
    random() < 0.5 ? { text: genre.name, subtitle: "" } : null,
  ];
  return shuffle(random, captions);
}

export function generateTrailer(context: MovieContext, story: TrailerStory): Trailer {
  const random = context.createStream("trailer");
  const style = pick(random, STYLES);
  const opening = { text: story.title, subtitle: "" };
  const finale = { text: story.title, subtitle: pick(random, context.dictionary.trailer.finales) };
  const middle = middleCaptions(random, context, story);
  const captions = random() < 0.5
    ? [opening, ...middle, finale]
    : [middle[0], opening, ...middle.slice(1), finale];
  const clips = chooseClips(random, story.genre.themes, captions.length);

  const scenes = captions.map((content, position) => {
    const range =
      content === finale ? SHOT_DURATION.finale
      : content === opening ? SHOT_DURATION.title
      : SHOT_DURATION.middle;

    return {
      duration: randomBetween(random, range.min, range.max),
      transition: pick(random, TRANSITIONS),
      shot: createShot(random, clips[position]),
      caption: caption(random, content),
    };
  });

  return { style, scenes, soundtrack: generateSoundtrack(random) };
}

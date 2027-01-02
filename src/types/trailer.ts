export type ShotFilter = "cold" | "warm" | "noir" | "vivid" | "faded";

export type Transition = "fade" | "flash" | "slide" | "zoom";

export type TextAnimation = "fade" | "slide" | "zoom" | "letters";

export type TrailerText = {
  text: string;
  animation: TextAnimation;
  duration: number;
};

export type TrailerShot = {
  clip: number;
  start: number;
  filter: ShotFilter;
  zoom: number;
  speed: number;
  duration: number;
};

export type Trailer = {
  duration: number;
  intro: TrailerText;
  shots: TrailerShot[];
  transitions: Transition[];
  actor: TrailerText & { label: string };
  title: TrailerText;
  music: {
    tempo: number;
    notes: number[];
    hits: number[];
  };
};

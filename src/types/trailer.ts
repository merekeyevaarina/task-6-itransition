import type { CLIP_LIBRARY } from "@/config/clips";
import type { Genre } from "@/types/generator";

export type ClipTheme = keyof typeof CLIP_LIBRARY;

export type Transition = "fade" | "flash" | "dip" | "slide" | "zoom" | "wipe";

export type TextAnimation = "rise" | "type" | "grow" | "slide" | "spread" | "flicker";

export type TextPosition = "center" | "top" | "bottom" | "left";

export type FontStyle = "poster" | "serif" | "modern" | "mono" | "rounded";

export type Grade = {
  color: string;
  blend: "multiply" | "soft-light" | "color" | "screen" | "saturation";
  strength: number;
};

export type Shot = {
  clip: string;
  start: number;
  speed: number;
  zoomFrom: number;
  zoomTo: number;
  panX: number;
  panY: number;
  grade: Grade;
};

export type Caption = {
  text: string;
  subtitle: string;
  animation: TextAnimation;
  position: TextPosition;
};

export type Scene = {
  duration: number;
  transition: Transition;
  shot: Shot;
  caption: Caption | null;
};

export type Soundtrack = {
  tempo: number;
  root: number;
  scale: number[];
  melody: number[];
  wave: "sawtooth" | "square" | "triangle";
};

export type TrailerStyle = {
  font: FontStyle;
  color: string;
  accent: string;
};

export type Trailer = {
  style: TrailerStyle;
  scenes: Scene[];
  soundtrack: Soundtrack;
};

export type TrailerStory = {
  title: string;
  leadActor: string;
  genre: Genre;
};

export type PlayerStatus = "idle" | "loading" | "playing" | "failed";

export type Playback = {
  stop: () => void;
  setMuted: (muted: boolean) => void;
};

export type PlaybackEvents = {
  onStart: () => void;
  onEnd: () => void;
  onError: () => void;
};

export type TextPlacement = {
  x: number;
  y: number;
  align: "center" | "left";
};

export type ClipVideos = Map<string, HTMLVideoElement>;

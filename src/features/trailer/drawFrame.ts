import type { ShotFilter, TextAnimation, Trailer } from "@/types/trailer";
import { applyFilter } from "./filters";
import { getScene, getTransition, type Scene } from "./timeline";
import { drawTransition } from "./transitions";

export const FRAME_WIDTH = 1280;
export const FRAME_HEIGHT = 720;

const BACKGROUND = "#0b0b0f";
const SHOT_COLORS: Record<ShotFilter, string> = {
  cold: "#14324a",
  warm: "#4a2a14",
  noir: "#222222",
  vivid: "#3d1250",
  faded: "#3f4a42",
};
const TEXT_WIDTH = FRAME_WIDTH * 0.85;
const ANIMATION_SHARE = 0.6;

type Line = {
  value: string;
  size: number;
  animation: TextAnimation;
};

const font = (size: number) => `bold ${size}px system-ui, sans-serif`;

function wrap(context: CanvasRenderingContext2D, value: string) {
  return value.split(" ").reduce<string[]>((lines, word) => {
    const last = lines.at(-1);
    const joined = `${last} ${word}`;

    if (last && context.measureText(joined).width <= TEXT_WIDTH) {
      return [...lines.slice(0, -1), joined];
    }

    return [...lines, word];
  }, []);
}

function drawText(
  context: CanvasRenderingContext2D,
  { value, size, animation }: Line,
  centerY: number,
  progress: number,
) {
  const shown = Math.min(1, progress / ANIMATION_SHARE);
  context.save();
  context.font = font(size);
  context.fillStyle = "#ffffff";
  context.textBaseline = "middle";
  context.translate(FRAME_WIDTH / 2, centerY);

  if (animation === "fade") {
    context.globalAlpha = shown;
  }

  if (animation === "slide") {
    context.translate((shown - 1) * FRAME_WIDTH, 0);
  }

  if (animation === "zoom") {
    context.scale(0.4 + 0.6 * shown, 0.4 + 0.6 * shown);
    context.globalAlpha = shown;
  }

  const lines = wrap(context, value);
  let letters =
    animation === "letters"
      ? Math.ceil(shown * lines.join("").length)
      : Infinity;

  lines.forEach((line, row) => {
    const width = Math.min(context.measureText(line).width, TEXT_WIDTH);
    const y = (row - (lines.length - 1) / 2) * size * 1.2;

    context.fillText(
      line.slice(0, Math.max(0, letters)),
      -width / 2,
      y,
      TEXT_WIDTH,
    );
    letters -= line.length;
  });

  context.restore();
}

function drawClip(
  context: CanvasRenderingContext2D,
  video: HTMLVideoElement,
  zoom: number,
) {
  const width = FRAME_WIDTH * zoom;
  const height = FRAME_HEIGHT * zoom;

  context.drawImage(
    video,
    (FRAME_WIDTH - width) / 2,
    (FRAME_HEIGHT - height) / 2,
    width,
    height,
  );
}

function drawScene(
  context: CanvasRenderingContext2D,
  trailer: Trailer,
  scene: Scene,
  videos: HTMLVideoElement[],
) {
  context.fillStyle =
    scene.kind === "shot" ? SHOT_COLORS[scene.content.filter] : BACKGROUND;
  context.fillRect(0, 0, FRAME_WIDTH, FRAME_HEIGHT);

  if (scene.kind === "shot") {
    const video = videos[trailer.shots.indexOf(scene.content)];

    if (video && video.readyState >= video.HAVE_CURRENT_DATA) {
      drawClip(context, video, scene.content.zoom);
    }

    applyFilter(context, scene.content.filter);
    return;
  }

  const { text, animation } = scene.content;
  const middle = FRAME_HEIGHT / 2;

  if (scene.kind === "actor") {
    const label = { value: trailer.actor.label, size: 48, animation };
    drawText(context, label, middle - 90, scene.progress);
    drawText(
      context,
      { value: text, size: 84, animation },
      middle + 40,
      scene.progress,
    );
    return;
  }

  const size = scene.kind === "title" ? 104 : 80;
  drawText(context, { value: text, size, animation }, middle, scene.progress);
}

const layers: CanvasRenderingContext2D[] = [];

function getLayer(index: number) {
  if (!layers[index]) {
    const canvas = document.createElement("canvas");
    canvas.width = FRAME_WIDTH;
    canvas.height = FRAME_HEIGHT;
    layers[index] = canvas.getContext("2d")!;
  }

  return layers[index];
}

export function drawFrame(
  context: CanvasRenderingContext2D,
  trailer: Trailer,
  time: number,
  videos: HTMLVideoElement[] = [],
) {
  const transition = getTransition(trailer, time);

  if (!transition) {
    drawScene(context, trailer, getScene(trailer, time), videos);
    return;
  }

  const previous = getLayer(0);
  const next = getLayer(1);
  drawScene(previous, trailer, transition.previous, videos);
  drawScene(next, trailer, transition.next, videos);
  drawTransition(
    context,
    transition.type,
    previous.canvas,
    next.canvas,
    transition.progress,
  );
}

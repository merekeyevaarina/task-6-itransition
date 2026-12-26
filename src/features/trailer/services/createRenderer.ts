import { FRAME, TRANSITION_SECONDS } from "@/config/player";
import type { ClipVideos, Scene, Trailer } from "@/types/trailer";
import { drawCaption } from "./drawCaption";
import { drawShot } from "./drawShot";
import { drawTransition } from "./drawTransition";
import { clamp } from "./easing";

export function createRenderer(canvas: HTMLCanvasElement, trailer: Trailer, videos: ClipVideos) {
  canvas.width = FRAME.width;
  canvas.height = FRAME.height;
  const buffer = document.createElement("canvas");
  buffer.width = FRAME.width;
  buffer.height = FRAME.height;
  const screen = canvas.getContext("2d");
  const offscreen = buffer.getContext("2d");
  if (!screen || !offscreen) throw new Error("Canvas is not supported");

  function drawScene(context: CanvasRenderingContext2D, scene: Scene, time: number): void {
    const video = videos.get(scene.shot.clip);
    if (!video) return;
    drawShot(context, video, scene.shot, clamp(time / scene.duration));
    if (scene.caption) drawCaption(context, scene.caption, trailer.style, time);
  }

  return function render(position: number, time: number): void {
    const scene = trailer.scenes[position];
    const previous = trailer.scenes[position - 1];

    if (time >= TRANSITION_SECONDS) {
      drawScene(screen, scene, time);
      return;
    }

    if (previous) {
      drawScene(screen, previous, previous.duration + time);
    } else {
      screen.fillStyle = "#000000";
      screen.fillRect(0, 0, FRAME.width, FRAME.height);
    }
    drawScene(offscreen, scene, time);
    drawTransition(screen, buffer, scene.transition, time / TRANSITION_SECONDS);
  };
}

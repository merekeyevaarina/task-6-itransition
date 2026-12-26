import { FRAME } from "@/config/player";
import type { Shot } from "@/types/trailer";

const LETTERBOX = 56;

export function drawShot(
  context: CanvasRenderingContext2D,
  video: HTMLVideoElement,
  shot: Shot,
  progress: number,
): void {
  const { width, height } = FRAME;
  const zoom = shot.zoomFrom + (shot.zoomTo - shot.zoomFrom) * progress;
  const drift = progress - 0.5;
  const x = -(width * zoom - width) * (0.5 + shot.panX * 0.5 * drift);
  const y = -(height * zoom - height) * (0.5 + shot.panY * 0.5 * drift);

  context.drawImage(video, x, y, width * zoom, height * zoom);

  context.save();
  context.globalCompositeOperation = shot.grade.blend;
  context.globalAlpha = shot.grade.strength;
  context.fillStyle = shot.grade.color;
  context.fillRect(0, 0, width, height);
  context.restore();

  const vignette = context.createRadialGradient(width / 2, height / 2, height * 0.3, width / 2, height / 2, width * 0.65);
  vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
  vignette.addColorStop(1, "rgba(0, 0, 0, 0.7)");
  context.fillStyle = vignette;
  context.fillRect(0, 0, width, height);

  context.fillStyle = "#000000";
  context.fillRect(0, 0, width, LETTERBOX);
  context.fillRect(0, height - LETTERBOX, width, LETTERBOX);
}

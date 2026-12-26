import { FRAME } from "@/config/player";
import type { Transition } from "@/types/trailer";
import { easeOut } from "./easing";

function cover(context: CanvasRenderingContext2D, color: string, alpha: number): void {
  context.save();
  context.globalAlpha = alpha;
  context.fillStyle = color;
  context.fillRect(0, 0, FRAME.width, FRAME.height);
  context.restore();
}

export function drawTransition(
  context: CanvasRenderingContext2D,
  next: HTMLCanvasElement,
  transition: Transition,
  progress: number,
): void {
  const { width, height } = FRAME;
  const eased = easeOut(progress);

  if (transition === "dip") {
    if (progress >= 0.5) context.drawImage(next, 0, 0);
    cover(context, "#000000", 1 - Math.abs(progress - 0.5) * 2);
    return;
  }

  context.save();
  if (transition === "fade") context.globalAlpha = progress;
  if (transition === "slide") context.translate(width * (1 - eased), 0);
  if (transition === "zoom") {
    context.globalAlpha = progress;
    context.translate(width / 2, height / 2);
    context.scale(1.6 - 0.6 * eased, 1.6 - 0.6 * eased);
    context.translate(-width / 2, -height / 2);
  }
  if (transition === "wipe") {
    context.beginPath();
    context.rect(0, 0, width * eased, height);
    context.clip();
  }
  context.drawImage(next, 0, 0);
  context.restore();

  if (transition === "flash") cover(context, "#ffffff", 1 - progress);
}

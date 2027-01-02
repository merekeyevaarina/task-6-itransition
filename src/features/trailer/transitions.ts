import type { Transition } from "@/types/trailer";

export function drawTransition(
  context: CanvasRenderingContext2D,
  transition: Transition,
  previous: HTMLCanvasElement,
  next: HTMLCanvasElement,
  progress: number,
) {
  const { width, height } = context.canvas;
  context.save();

  if (transition === "fade") {
    context.drawImage(previous, 0, 0);
    context.globalAlpha = progress;
    context.drawImage(next, 0, 0);
  }

  if (transition === "flash") {
    context.drawImage(progress < 0.5 ? previous : next, 0, 0);
    context.globalAlpha = 1 - Math.abs(2 * progress - 1);
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, width, height);
  }

  if (transition === "slide") {
    context.drawImage(previous, -progress * width, 0);
    context.drawImage(next, (1 - progress) * width, 0);
  }

  if (transition === "zoom") {
    const scale = 1.6 - 0.6 * progress;

    context.drawImage(previous, 0, 0);
    context.globalAlpha = progress;
    context.translate(width / 2, height / 2);
    context.scale(scale, scale);
    context.drawImage(next, -width / 2, -height / 2);
  }

  context.restore();
}

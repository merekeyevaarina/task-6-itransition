import type { ShotFilter } from "@/types/trailer";

type Layer = {
  mode: GlobalCompositeOperation;
  color?: string;
  strength: number;
};

const FILTER_LAYERS: Record<ShotFilter, Layer[]> = {
  cold: [
    { mode: "color", color: "#2f6fb5", strength: 0.35 },
    { mode: "multiply", color: "#a9cdf5", strength: 0.6 },
  ],
  warm: [
    { mode: "color", color: "#c9741f", strength: 0.3 },
    { mode: "soft-light", color: "#ff9a2e", strength: 0.7 },
  ],
  noir: [
    { mode: "saturation", color: "#000000", strength: 1 },
    { mode: "overlay", color: "#404040", strength: 0.6 },
  ],
  vivid: [
    { mode: "overlay", strength: 0.55 },
    { mode: "screen", strength: 0.2 },
  ],
  faded: [
    { mode: "saturation", color: "#000000", strength: 0.5 },
    { mode: "screen", color: "#6b6254", strength: 0.55 },
  ],
};

export function applyFilter(
  context: CanvasRenderingContext2D,
  filter: ShotFilter,
) {
  const { width, height } = context.canvas;
  context.save();

  for (const { mode, color, strength } of FILTER_LAYERS[filter]) {
    context.globalCompositeOperation = mode;
    context.globalAlpha = strength;

    if (color) {
      context.fillStyle = color;
      context.fillRect(0, 0, width, height);
    } else {
      context.drawImage(context.canvas, 0, 0);
    }
  }

  context.restore();
}

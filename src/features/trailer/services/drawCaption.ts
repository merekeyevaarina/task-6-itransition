import { FRAME } from "@/config/player";
import type { Caption, TextPlacement, TextPosition, TrailerStyle } from "@/types/trailer";
import { clamp, easeOut } from "./easing";
import { FONTS } from "./fonts";

const PLACEMENTS: Record<TextPosition, TextPlacement> = {
  center: { x: FRAME.width / 2, y: FRAME.height / 2, align: "center" },
  top: { x: FRAME.width / 2, y: 210, align: "center" },
  bottom: { x: FRAME.width / 2, y: FRAME.height - 210, align: "center" },
  left: { x: 100, y: FRAME.height - 230, align: "left" },
};

const MAX_WIDTH = FRAME.width - 240;
const TITLE_SIZE = 100;
const MIN_SIZE = 40;
const ENTRANCE_SECONDS = 0.6;

function wrap(context: CanvasRenderingContext2D, text: string): string[] {
  return text.split(" ").reduce<string[]>((lines, word) => {
    const last = lines.at(-1);
    const joined = last ? `${last} ${word}` : word;
    if (last && context.measureText(joined).width <= MAX_WIDTH) {
      return [...lines.slice(0, -1), joined];
    }
    return [...lines, word];
  }, []);
}

function fit(context: CanvasRenderingContext2D, text: string, family: string) {
  for (let size = TITLE_SIZE; ; size -= 6) {
    context.font = `700 ${size}px ${family}`;
    const lines = wrap(context, text);
    const fits = lines.length <= 3 && lines.every((line) => context.measureText(line).width <= MAX_WIDTH);
    if (fits || size <= MIN_SIZE) return { size, lines };
  }
}

function drawSpread(
  context: CanvasRenderingContext2D,
  line: string,
  { x, y, align }: TextPlacement,
  spacing: number,
): void {
  const letters = [...line];
  const total = context.measureText(line).width + spacing * (letters.length - 1);
  let cursor = align === "center" ? x - total / 2 : x;
  context.textAlign = "left";
  letters.forEach((letter) => {
    context.fillText(letter, cursor, y);
    cursor += context.measureText(letter).width + spacing;
  });
}

export function drawCaption(
  context: CanvasRenderingContext2D,
  caption: Caption,
  style: TrailerStyle,
  time: number,
): void {
  const placement = PLACEMENTS[caption.position];
  const family = FONTS[style.font];
  const entrance = easeOut(time / ENTRANCE_SECONDS);
  const { animation } = caption;
  const { size, lines } = fit(context, caption.text.toUpperCase(), family);
  const lineHeight = size * 1.1;
  const top = placement.y - ((lines.length - 1) * lineHeight) / 2;
  const total = lines.join("").length;
  let typed = animation === "type" ? Math.ceil(total * clamp(time / 0.8)) : total;

  context.save();
  context.textBaseline = "middle";
  context.textAlign = placement.align;
  context.shadowColor = "rgba(0, 0, 0, 0.85)";
  context.shadowBlur = 24;
  context.globalAlpha = animation === "type" ? 1 : entrance;
  if (animation === "flicker" && time < 0.6) {
    context.globalAlpha = Math.floor(time * 18) % 2 === 0 ? 1 : 0.15;
  }
  if (animation === "rise") context.translate(0, (1 - entrance) * 70);
  if (animation === "slide") context.translate((entrance - 1) * 240, 0);
  if (animation === "grow") {
    const scale = 0.7 + 0.3 * entrance + time * 0.02;
    context.translate(placement.x, placement.y);
    context.scale(scale, scale);
    context.translate(-placement.x, -placement.y);
  }

  context.fillStyle = style.color;
  lines.forEach((line, row) => {
    const visible = line.slice(0, Math.max(0, typed));
    typed -= line.length;
    const y = top + row * lineHeight;
    if (animation === "spread") {
      drawSpread(context, visible, { ...placement, y }, (1 - entrance) * 26 + 2);
    } else {
      context.fillText(visible, placement.x, y);
    }
  });

  if (caption.subtitle) {
    context.globalAlpha = easeOut((time - 0.3) / ENTRANCE_SECONDS);
    context.textAlign = placement.align;
    context.fillStyle = style.accent;
    context.font = `600 34px ${family}`;
    context.fillText(caption.subtitle.toUpperCase(), placement.x, top + lines.length * lineHeight);
  }

  context.restore();
}

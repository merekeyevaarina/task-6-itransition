import type { Trailer } from "@/types/trailer";
import { FONTS } from "./fonts";

export async function loadFonts({ style, scenes }: Trailer): Promise<void> {
  const text = scenes
    .map(({ caption }) => (caption ? `${caption.text}${caption.subtitle}`.toUpperCase() : ""))
    .join("");

  await Promise.all(
    [600, 700].map((weight) => document.fonts.load(`${weight} 40px ${FONTS[style.font]}`, text)),
  );
}

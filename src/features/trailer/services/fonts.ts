import { Montserrat, Nunito, Oswald, Playfair_Display, Roboto_Mono } from "next/font/google";
import type { FontStyle } from "@/types/trailer";

const poster = Oswald({ weight: ["600", "700"], subsets: ["latin", "latin-ext", "cyrillic"], preload: false });
const serif = Playfair_Display({ weight: ["600", "700"], subsets: ["latin", "latin-ext", "cyrillic"], preload: false });
const modern = Montserrat({ weight: ["600", "700"], subsets: ["latin", "latin-ext", "cyrillic"], preload: false });
const mono = Roboto_Mono({ weight: ["600", "700"], subsets: ["latin", "latin-ext", "cyrillic"], preload: false });
const rounded = Nunito({ weight: ["600", "700"], subsets: ["latin", "latin-ext", "cyrillic"], preload: false });

export const FONTS: Record<FontStyle, string> = {
  poster: poster.style.fontFamily,
  serif: serif.style.fontFamily,
  modern: modern.style.fontFamily,
  mono: mono.style.fontFamily,
  rounded: rounded.style.fontFamily,
};

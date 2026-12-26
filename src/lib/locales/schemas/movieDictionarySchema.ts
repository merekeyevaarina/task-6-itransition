import { z } from "zod";
import { CLIP_LIBRARY } from "@/config/clips";

const word = z.string().min(1);
const words = z.array(word).min(1);

export const movieDictionarySchema = z.object({
  fakerLocale: word,
  genres: z
    .array(z.object({ name: word, themes: z.array(z.enum(Object.keys(CLIP_LIBRARY))).min(1) }))
    .min(1),
  titles: z
    .array(z.object({ patterns: words, words: z.record(z.string(), words) }))
    .min(1),
  reviews: z.array(words).min(1),
  trailer: z.object({ taglines: words, presents: words, finales: words }),
});

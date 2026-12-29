import { BATCH_SIZE } from "@/lib/config";
import { getPageSeed } from "@/lib/random/pageSeed";
import { sampleCount } from "@/lib/random/sampleCount";
import { createStream } from "@/lib/random/streams";
import type { GeneratedMovie, GenerationRequest } from "@/types/generation";

export function generateMovies({
  locale,
  seed,
  page,
  likes,
  reviews,
}: GenerationRequest): GeneratedMovie[] {
  const pageSeed = getPageSeed(seed, page);
  const firstIndex = (page - 1) * BATCH_SIZE + 1;

  return Array.from({ length: BATCH_SIZE }, (_, offset) => {
    const index = firstIndex + offset;
    return {
      index,
      likes: sampleCount(likes, createStream(locale, pageSeed, index, "likes")),
      reviews: sampleCount(
        reviews,
        createStream(locale, pageSeed, index, "reviews"),
      ),
      mainCheck: createStream(locale, pageSeed, index, "main")(),
      trailerCheck: createStream(locale, pageSeed, index, "trailer")(),
    };
  });
}

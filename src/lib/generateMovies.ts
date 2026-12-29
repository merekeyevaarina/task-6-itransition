import { BATCH_SIZE } from "@/lib/config";
import { createFaker } from "@/lib/createFaker";
import { generateMainData } from "@/lib/generateMainData";
import { generateReviews } from "@/lib/generateReviews";
import { getLocaleData } from "@/lib/localeData";
import { getPageSeed } from "@/lib/random/pageSeed";
import { sampleCount } from "@/lib/random/sampleCount";
import { createStream } from "@/lib/random/streams";
import type { GeneratedMovie, GenerationRequest } from "@/types/generation";
import type { StreamName } from "@/types/random";

export function generateMovies({
  locale,
  seed,
  page,
  likes,
  reviews,
}: GenerationRequest): GeneratedMovie[] {
  const faker = createFaker(getLocaleData(locale));
  const pageSeed = getPageSeed(seed, page);
  const firstIndex = (page - 1) * BATCH_SIZE + 1;

  return Array.from({ length: BATCH_SIZE }, (_, offset) => {
    const index = firstIndex + offset;
    const stream = (name: StreamName) =>
      createStream(locale, pageSeed, index, name);

    return {
      index,
      ...generateMainData(faker, stream("main")),
      likes: sampleCount(likes, stream("likes")),
      reviews: generateReviews(faker, reviews, stream("reviews")),
      trailerSeed: stream("trailer").int32() >>> 0,
    };
  });
}

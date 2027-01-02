import { BATCH_SIZE, SHOTS_MAX } from "@/lib/config";
import { createFaker } from "@/lib/createFaker";
import { generateMainData } from "@/lib/generateMainData";
import { generateReviews } from "@/lib/generateReviews";
import { generateTrailer, shuffleClips } from "@/lib/generateTrailer";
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
  const data = getLocaleData(locale);
  const faker = createFaker(data);
  const pageSeed = getPageSeed(seed, page);
  const firstIndex = (page - 1) * BATCH_SIZE + 1;
  const clips = shuffleClips(createStream(locale, pageSeed, 0, "trailer"));

  return Array.from({ length: BATCH_SIZE }, (_, offset) => {
    const index = firstIndex + offset;
    const stream = (name: StreamName) =>
      createStream(locale, pageSeed, index, name);

    const main = generateMainData(faker, stream("main"));
    const trailerStream = stream("trailer");

    return {
      index,
      ...main,
      likes: sampleCount(likes, stream("likes")),
      reviews: generateReviews(faker, reviews, stream("reviews")),
      trailerSeed: trailerStream.int32() >>> 0,
      trailer: generateTrailer(
        trailerStream,
        main,
        clips.slice(offset * SHOTS_MAX, (offset + 1) * SHOTS_MAX),
        data.trailer,
      ),
    };
  });
}

import { randomCount, seedFaker, shuffle } from "@/lib/random/stream";
import type { MovieContext } from "@/types/generator";
import type { Review } from "@/types/movies";
import { fillTemplate } from "./template";

function generateReview(
  { faker, createStream }: MovieContext,
  sentences: string[][],
  position: number,
  leadActor: string,
): Review {
  const random = createStream(`review:${position}`);
  const seeded = seedFaker(faker, random);
  const author = seeded.person.fullName();
  const text = sentences
    .map((options) =>
      fillTemplate(options[position % options.length], random, {
        actor: () => leadActor,
      }),
    )
    .join(" ");

  return { author, text };
}

export function generateReviews(
  context: MovieContext,
  average: number,
  leadActor: string,
): Review[] {
  const count = randomCount(context.createStream("reviews"), average);

  const sentences = context.dictionary.reviews.map((options, part) =>
    shuffle(context.createStream(`review-order:${part}`), options),
  );

  return Array.from({ length: count }, (_, position) =>
    generateReview(context, sentences, position, leadActor),
  );
}

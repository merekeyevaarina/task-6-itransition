import { BATCH_SIZE } from "@/config/generator";
import { createRandom } from "@/lib/random/stream";
import { getLocaleData } from "@/lib/locales/loadLocales";
import type { MovieContext } from "@/types/generator";
import type { Movie, MovieQuery } from "@/types/movies";
import { generateActors } from "../generators/actors";
import { generateGenre, generateYear } from "../generators/details";
import { generateLikes } from "../generators/likes";
import { generateReviews } from "../generators/reviews";
import { generateTitle } from "../generators/title";
import { generateTrailer } from "@/features/trailer/generators/trailer";

export function generateMovie(query: MovieQuery, position: number): Movie {
  const { locale, seed, page, likes, reviews } = query;
  const context: MovieContext = {
    ...getLocaleData(locale),
    createStream: (name) => createRandom(seed, locale, page, position, name),
  };
  const actors = generateActors(context);
  const title = generateTitle(context);
  const genre = generateGenre(context);

  return {
    index: (page - 1) * BATCH_SIZE + position + 1,
    title,
    actors,
    year: generateYear(context),
    genre: genre.name,
    likes: generateLikes(context, likes),
    reviews: generateReviews(context, reviews, actors[0]),
    trailer: generateTrailer(context, { title, genre, leadActor: actors[0] }),
  };
}

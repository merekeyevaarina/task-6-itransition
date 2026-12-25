import { BATCH_SIZE } from "@/config/generator";
import type { MovieBatch, MovieQuery } from "@/types/movies";
import { generateMovie } from "./generateMovie";

export function generateMovieBatch(query: MovieQuery): MovieBatch {
  return {
    page: query.page,
    movies: Array.from({ length: BATCH_SIZE }, (_, position) =>
      generateMovie(query, position),
    ),
  };
}

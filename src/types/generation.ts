import type { Movie } from "@/types/movie";
import type { Trailer } from "@/types/trailer";

export type GenerationRequest = {
  locale: string;
  seed: string;
  page: number;
  likes: number;
  reviews: number;
};

export type GeneratedMovie = Movie & {
  trailerSeed: number;
  trailer: Trailer;
};

export type GenerationError = {
  error: "invalid_parameter";
  parameter: string;
};

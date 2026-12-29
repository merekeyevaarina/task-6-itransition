import type { Movie } from "@/types/movie";

export type GenerationRequest = {
  locale: string;
  seed: string;
  page: number;
  likes: number;
  reviews: number;
};

export type GeneratedMovie = Movie & {
  trailerSeed: number;
};

export type GenerationError = {
  error: "invalid_parameter";
  parameter: string;
};

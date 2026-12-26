import type { Locale } from "@/types/locales";

export type Review = {
  author: string;
  text: string;
};

export type Poster = {
  angle: number;
  fromHue: number;
  toHue: number;
};

export type MovieCore = {
  title: string;
  actors: string[];
  year: number;
  genre: string;
};

export type Movie = MovieCore & {
  index: number;
  likes: number;
  reviews: Review[];
  poster: Poster;
};

export type MovieQuery = {
  locale: Locale;
  seed: string;
  page: number;
  likes: number;
  reviews: number;
};

export type MovieBatch = {
  page: number;
  movies: Movie[];
};

export type MovieFilters = Omit<MovieQuery, "page">;

export type PageResult = {
  key: string;
  movies: Movie[];
  failed: boolean;
};

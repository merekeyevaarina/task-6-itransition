export type GenerationRequest = {
  locale: string;
  seed: string;
  page: number;
  likes: number;
  reviews: number;
};

export type GeneratedMovie = {
  index: number;
  likes: number;
  reviews: number;
  mainCheck: number;
  trailerCheck: number;
};

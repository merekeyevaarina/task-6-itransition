export type Review = {
  author: string;
  text: string;
};

export type Movie = {
  index: number;
  title: string;
  actors: string[];
  year: number;
  genre: string;
  likes: number;
  reviews: Review[];
};

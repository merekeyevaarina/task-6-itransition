import { describe, expect, it } from "vitest";
import type { GeneratedMovie, GenerationRequest } from "@/types/generation";
import { generateMovies } from "./generateMovies";

const base: GenerationRequest = {
  locale: "en-US",
  seed: "42",
  page: 1,
  likes: 3.7,
  reviews: 1.2,
};

const generate = (changes: Partial<GenerationRequest> = {}) =>
  generateMovies({ ...base, ...changes });

const without = (movies: GeneratedMovie[], field: "likes" | "reviews") =>
  movies.map((movie) => ({ ...movie, [field]: null }));

const core = (movies: GeneratedMovie[]) =>
  movies.map((movie) => [movie.title, movie.trailerSeed]);

describe("generateMovies", () => {
  it("returns the same batch for the same request", () => {
    expect(generate()).toEqual(generate());
    expect(generate()).toHaveLength(20);
  });

  it("changes titles and trailers with the seed and the page", () => {
    expect(core(generate({ seed: "43" }))).not.toEqual(core(generate()));
    expect(core(generate({ page: 2 }))).not.toEqual(core(generate()));
  });

  it("changes only likes when likes change", () => {
    const changed = generate({ likes: 8.5 });
    expect(changed).not.toEqual(generate());
    expect(without(changed, "likes")).toEqual(without(generate(), "likes"));
  });

  it("changes only reviews when reviews change", () => {
    const changed = generate({ reviews: 6.5 });
    expect(changed).not.toEqual(generate());
    expect(without(changed, "reviews")).toEqual(
      without(generate(), "reviews"),
    );
  });

  it.each([0, 10])("gives exactly %i likes and reviews", (count) => {
    for (const movie of generate({ likes: count, reviews: count })) {
      expect(movie.likes).toBe(count);
      expect(movie.reviews).toHaveLength(count);
    }
  });

  it("starts the second page at 21", () => {
    expect(generate({ page: 2 }).map((movie) => movie.index)).toEqual(
      Array.from({ length: 20 }, (_, offset) => 21 + offset),
    );
  });
});

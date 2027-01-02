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

const content = (movies: GeneratedMovie[]) => ({
  titles: movies.map((movie) => movie.title),
  actors: movies.map((movie) => movie.actors),
  texts: movies.map((movie) => movie.reviews.map((review) => review.text)),
  trailers: movies.map((movie) => movie.trailer),
});

describe("generateMovies", () => {
  it("returns the same batch for the same request", () => {
    expect(generate()).toEqual(generate());
    expect(generate()).toHaveLength(20);
  });

  it.each<Partial<GenerationRequest>>([
    { seed: "43" },
    { page: 2 },
    { locale: "de-DE" },
  ])("changes titles, actors, reviews and trailers with %o", (changes) => {
    const original = content(generate());
    const changed = content(generate(changes));

    expect(changed.titles).not.toEqual(original.titles);
    expect(changed.actors).not.toEqual(original.actors);
    expect(changed.texts).not.toEqual(original.texts);
    expect(changed.trailers).not.toEqual(original.trailers);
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

  it("keeps the shared reviews when the average changes", () => {
    const more = generate({ reviews: 6.5 });

    generate().forEach((movie, position) => {
      expect(more[position].reviews.slice(0, movie.reviews.length)).toEqual(
        movie.reviews,
      );
    });
  });

  it.each([0, 10])("gives exactly %i likes and reviews", (count) => {
    for (const movie of generate({ likes: count, reviews: count })) {
      expect(movie.likes).toBe(count);
      expect(movie.reviews).toHaveLength(count);
    }
  });

  it.each([0.5, 3.7])("averages %d likes and reviews", (average) => {
    const movies = Array.from({ length: 100 }, (_, offset) =>
      generate({ page: offset + 1, likes: average, reviews: average }),
    ).flat();
    const mean = (counts: number[]) =>
      counts.reduce((sum, count) => sum + count, 0) / counts.length;

    expect(
      Math.abs(mean(movies.map((movie) => movie.likes)) - average),
    ).toBeLessThan(0.05);
    expect(
      Math.abs(mean(movies.map((movie) => movie.reviews.length)) - average),
    ).toBeLessThan(0.05);
  });

  it("starts the second page at 21", () => {
    expect(generate({ page: 2 }).map((movie) => movie.index)).toEqual(
      Array.from({ length: 20 }, (_, offset) => 21 + offset),
    );
  });
});

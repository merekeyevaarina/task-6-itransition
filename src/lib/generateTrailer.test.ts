import { describe, expect, it } from "vitest";
import { CLIP_COUNT } from "./config";
import { generateMovies } from "./generateMovies";
import { getLocales } from "./locales";

const pages = (locale: string) =>
  Array.from({ length: 20 }, (_, offset) =>
    generateMovies({
      locale,
      seed: "42",
      page: offset + 1,
      likes: 0,
      reviews: 0,
    }),
  );

describe.each(getLocales().map((locale) => locale.code))(
  "trailers for %s",
  (code) => {
    const generated = pages(code);
    const movies = generated.flat();

    it("last 7 to 9 seconds with 2 or 3 shots", () => {
      for (const { trailer } of movies) {
        const parts = [
          trailer.intro,
          ...trailer.shots,
          trailer.actor,
          trailer.title,
        ];
        const seconds = parts.reduce((sum, part) => sum + part.duration, 0);

        expect(trailer.duration).toBeCloseTo(seconds, 5);
        expect(trailer.duration).toBeGreaterThanOrEqual(7);
        expect(trailer.duration).toBeLessThanOrEqual(9);
        expect([2, 3]).toContain(trailer.shots.length);
        expect(trailer.transitions).toHaveLength(trailer.shots.length);
      }
    });

    it("shows the title and an actor of the movie", () => {
      for (const { title, actors, trailer } of movies) {
        expect(trailer.title.text).toBe(title);
        expect(actors).toContain(trailer.actor.text);
      }
    });

    it("does not repeat clips on a page", () => {
      for (const page of generated) {
        const clips = page.flatMap((movie) =>
          movie.trailer.shots.map((shot) => shot.clip),
        );

        expect(new Set(clips).size).toBe(clips.length);
        expect(Math.min(...clips)).toBeGreaterThanOrEqual(0);
        expect(Math.max(...clips)).toBeLessThan(CLIP_COUNT);
      }
    });
  },
);

import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { GET } from "./route";

const call = (query: string) =>
  GET(new NextRequest(`http://localhost/api/movies?${query}`));

describe("GET /api/movies", () => {
  it("returns a batch of movies", async () => {
    const response = await call(
      "locale=en-US&seed=42&page=2&likes=10&reviews=0",
    );
    const { movies } = await response.json();

    expect(response.status).toBe(200);
    expect(movies).toHaveLength(20);
    expect(movies[0]).toMatchObject({ index: 21, likes: 10, reviews: [] });
  });

  it("answers 400 to invalid parameters", async () => {
    const response = await call(
      "locale=en-US&seed=42&page=1&likes=11&reviews=0",
    );

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: "invalid_parameter",
      parameter: "likes",
    });
  });
});

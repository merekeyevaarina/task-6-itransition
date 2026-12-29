import { describe, expect, it } from "vitest";
import { parseGenerationRequest } from "./parseGenerationRequest";

const valid = {
  locale: "en-US",
  seed: "42",
  page: "1",
  likes: "3.7",
  reviews: "1.2",
};

const parse = (changes: Record<string, string> = {}) =>
  parseGenerationRequest(new URLSearchParams({ ...valid, ...changes }));

describe("parseGenerationRequest", () => {
  it("parses valid parameters", () => {
    expect(parse()).toEqual({
      request: {
        locale: "en-US",
        seed: "42",
        page: 1,
        likes: 3.7,
        reviews: 1.2,
      },
    });
  });

  it("accepts an empty seed and the range limits", () => {
    expect(parse({ seed: "", likes: "0", reviews: "10" })).toHaveProperty(
      "request",
    );
  });

  it.each([
    ["locale", "xx"],
    ["seed", "abc"],
    ["seed", "1".repeat(21)],
    ["page", "0"],
    ["page", "1.5"],
    ["likes", "10.1"],
    ["likes", ""],
    ["reviews", "-1"],
    ["reviews", "abc"],
  ])("rejects %s=%s", (name, value) => {
    expect(parse({ [name]: value })).toEqual({
      error: "invalid_parameter",
      parameter: name,
    });
  });
});

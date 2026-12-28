import { describe, expect, it } from "vitest";
import { sampleCount } from "./sampleCount";

describe("sampleCount", () => {
  it("returns whole averages unchanged", () => {
    for (const average of [0, 5, 10]) {
      expect(sampleCount(average, () => 0)).toBe(average);
      expect(sampleCount(average, () => 0.999)).toBe(average);
    }
  });

  it("adds one with the probability of the fraction", () => {
    expect(sampleCount(3.7, () => 0.69)).toBe(4);
    expect(sampleCount(3.7, () => 0.71)).toBe(3);
  });
});

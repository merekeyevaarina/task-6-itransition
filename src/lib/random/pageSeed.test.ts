import { describe, expect, it } from "vitest";
import { getPageSeed } from "./pageSeed";

describe("getPageSeed", () => {
  it("combines the seed and the page with MAD", () => {
    expect(getPageSeed("42", 1)).toBe(BigInt("9039304369631583587"));
  });

  it("treats an empty seed as zero", () => {
    expect(getPageSeed("", 5)).toBe(getPageSeed("0", 5));
    expect(getPageSeed("", 5)).toBe(BigInt(5));
  });

  it("wraps around modulo 2^64", () => {
    expect(getPageSeed("18446744073709551616", 1)).toBe(getPageSeed("0", 1));
    expect(getPageSeed("99999999999999999999", 1) < BigInt(2) ** BigInt(64))
      .toBe(true);
  });

  it("gives different pages different seeds", () => {
    expect(getPageSeed("42", 1)).not.toBe(getPageSeed("42", 2));
  });
});

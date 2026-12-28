import { describe, expect, it } from "vitest";
import { createStream } from "./streams";

const take = (stream: () => number) => [stream(), stream(), stream()];
const main = () => take(createStream(BigInt(123), 1, "main"));

describe("createStream", () => {
  it("repeats the sequence for the same input", () => {
    expect(main()).toEqual(main());
  });

  it("depends on the page seed, position and name", () => {
    expect(take(createStream(BigInt(124), 1, "main"))).not.toEqual(main());
    expect(take(createStream(BigInt(123), 2, "main"))).not.toEqual(main());
    expect(take(createStream(BigInt(123), 1, "trailer"))).not.toEqual(main());
  });

  it("keeps streams independent", () => {
    const expected = main();
    take(createStream(BigInt(123), 1, "likes"));
    expect(main()).toEqual(expected);
  });
});

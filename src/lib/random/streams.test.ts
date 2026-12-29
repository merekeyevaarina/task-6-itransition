import { describe, expect, it } from "vitest";
import { createStream } from "./streams";

const take = (stream: () => number) => [stream(), stream(), stream()];
const main = () => take(createStream("en-US", BigInt(123), 1, "main"));

describe("createStream", () => {
  it("repeats the sequence for the same input", () => {
    expect(main()).toEqual(main());
  });

  it("depends on the locale, page seed, position and name", () => {
    for (const stream of [
      createStream("de-DE", BigInt(123), 1, "main"),
      createStream("en-US", BigInt(124), 1, "main"),
      createStream("en-US", BigInt(123), 2, "main"),
      createStream("en-US", BigInt(123), 1, "trailer"),
    ]) {
      expect(take(stream)).not.toEqual(main());
    }
  });

  it("keeps streams independent", () => {
    const expected = main();
    take(createStream("en-US", BigInt(123), 1, "likes"));
    expect(main()).toEqual(expected);
  });
});

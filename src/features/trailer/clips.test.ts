import { existsSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import clips from "@/lib/clips.json";
import { CLIP_COUNT } from "@/lib/config";
import { getClipUrl } from "./clips";

describe("getClipUrl", () => {
  it("finds a file for every clip number", () => {
    for (let clip = 0; clip < CLIP_COUNT; clip++) {
      expect(existsSync(`public${getClipUrl(clip)}`)).toBe(true);
    }
  });

  it("lists a source for every file", () => {
    const files = readdirSync("public/clips").filter((file) =>
      file.endsWith(".mp4"),
    );

    expect(files).toHaveLength(clips.length);
  });
});

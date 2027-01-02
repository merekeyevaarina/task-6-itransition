import { describe, expect, it } from "vitest";
import type { Trailer } from "@/types/trailer";
import { getScene } from "./timeline";

const text = (value: string, duration: number) => ({
  text: value,
  animation: "fade" as const,
  duration,
});

const shot = (clip: number) => ({
  clip,
  start: 0,
  filter: "cold" as const,
  zoom: 1,
  speed: 1,
  duration: 2,
});

const trailer: Trailer = {
  duration: 8,
  intro: text("Intro", 1.5),
  shots: [shot(1), shot(2)],
  transitions: ["fade", "flash"],
  actor: { label: "Starring", ...text("Actor", 1) },
  title: text("Title", 1.5),
  music: { tempo: 90, notes: [], hits: [] },
};

describe("getScene", () => {
  it.each([
    [0, "intro"],
    [1.5, "shot"],
    [3.5, "shot"],
    [5.5, "actor"],
    [6.5, "title"],
  ])("shows at %d seconds the %s", (time, kind) => {
    expect(getScene(trailer, time).kind).toBe(kind);
  });

  it("switches the clip between shots", () => {
    expect(getScene(trailer, 2).content).toMatchObject({ clip: 1 });
    expect(getScene(trailer, 4).content).toMatchObject({ clip: 2 });
  });

  it("reports the progress of a scene", () => {
    expect(getScene(trailer, 2.5).progress).toBe(0.5);
  });

  it("ends on the complete title", () => {
    expect(getScene(trailer, trailer.duration)).toMatchObject({
      kind: "title",
      progress: 1,
    });
  });
});

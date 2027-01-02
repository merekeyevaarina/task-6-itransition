import { describe, expect, it } from "vitest";
import type { Trailer } from "@/types/trailer";
import { getScene, getTransition } from "./timeline";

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

describe("getTransition", () => {
  it("enters the first shot from the intro", () => {
    expect(getTransition(trailer, 1.7)).toMatchObject({
      type: "fade",
      previous: { kind: "intro", progress: 1 },
      next: { kind: "shot" },
    });
    expect(getTransition(trailer, 1.7)?.progress).toBeCloseTo(0.5, 5);
  });

  it("enters the next shot from the previous one", () => {
    expect(getTransition(trailer, 3.5)).toMatchObject({
      type: "flash",
      progress: 0,
      previous: { content: { clip: 1 } },
      next: { content: { clip: 2 } },
    });
  });

  it.each([0, 2, 3, 5.5, 6.5])("has no transition at %d seconds", (time) => {
    expect(getTransition(trailer, time)).toBeNull();
  });
});

import type { Trailer, TrailerText, TrailerShot } from "@/types/trailer";

export type Scene = { progress: number } & (
  | { kind: "intro" | "actor" | "title"; content: TrailerText }
  | { kind: "shot"; content: TrailerShot }
);

function listScenes({ intro, shots, actor, title }: Trailer) {
  return [
    { kind: "intro" as const, content: intro },
    ...shots.map((content) => ({ kind: "shot" as const, content })),
    { kind: "actor" as const, content: actor },
    { kind: "title" as const, content: title },
  ];
}

export function getScene(trailer: Trailer, time: number): Scene {
  let start = 0;

  for (const scene of listScenes(trailer)) {
    const end = start + scene.content.duration;

    if (time < end) {
      const progress = Math.max(0, time - start) / scene.content.duration;
      return { ...scene, progress };
    }

    start = end;
  }

  return { kind: "title", content: trailer.title, progress: 1 };
}

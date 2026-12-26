import type { Playback, PlaybackEvents, Trailer } from "@/types/trailer";
import { unlockAudio } from "./audioContext";
import { createRenderer } from "./createRenderer";
import { loadFonts } from "./loadFonts";
import { loadVideos, releaseVideos } from "./loadVideos";
import { playSoundtrack } from "./playSoundtrack";

export function playTrailer(
  canvas: HTMLCanvasElement,
  trailer: Trailer,
  events: PlaybackEvents,
): Playback {
  const controller = new AbortController();
  const audio = unlockAudio();
  const starts = trailer.scenes.map((_, position) =>
    trailer.scenes.slice(0, position).reduce((sum, scene) => sum + scene.duration, 0),
  );
  const total = starts[starts.length - 1] + trailer.scenes[trailer.scenes.length - 1].duration;
  let soundtrack: ReturnType<typeof playSoundtrack> | null = null;
  let muted = false;
  let frame = 0;
  let cleanup = () => {};

  async function run(): Promise<void> {
    const [videos] = await Promise.all([
      loadVideos(trailer.scenes.map((scene) => scene.shot), controller.signal).then((loaded) => {
        cleanup = () => releaseVideos(loaded);
        if (controller.signal.aborted) cleanup();
        return loaded;
      }),
      loadFonts(trailer),
    ]);
    if (controller.signal.aborted) return cleanup();

    const render = createRenderer(canvas, trailer, videos);
    soundtrack = playSoundtrack(audio, trailer.soundtrack, starts, total, muted);
    events.onStart();

    const startedAt = performance.now();
    let current = -1;

    function tick(now: number): void {
      const elapsed = Math.max(0, (now - startedAt) / 1000);
      if (elapsed >= total) return events.onEnd();

      const position = starts.findLastIndex((start) => start <= elapsed);
      if (position !== current) {
        current = position;
        void videos.get(trailer.scenes[position].shot.clip)?.play().catch(() => {});
      }
      render(position, elapsed - starts[position]);
      frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
  }

  run().catch(() => {
    if (!controller.signal.aborted) events.onError();
  });

  return {
    stop() {
      controller.abort();
      cancelAnimationFrame(frame);
      soundtrack?.stop();
      cleanup();
    },
    setMuted(value) {
      muted = value;
      soundtrack?.setMuted(value);
    },
  };
}

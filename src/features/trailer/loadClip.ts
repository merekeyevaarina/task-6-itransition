import type { TrailerShot } from "@/types/trailer";
import { getClipUrl } from "./clips";

export function loadClip({ clip, start, speed }: TrailerShot) {
  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  video.defaultPlaybackRate = speed;

  const ready = new Promise<void>((resolve) => {
    video.addEventListener(
      "loadeddata",
      () => {
        video.addEventListener("seeked", () => resolve(), { once: true });
        video.currentTime = start;
      },
      { once: true },
    );
    video.addEventListener("error", () => resolve(), { once: true });
  });

  video.src = getClipUrl(clip);

  return { video, ready };
}

export function releaseClip(video: HTMLVideoElement) {
  video.pause();
  video.removeAttribute("src");
  video.load();
}

import type { ClipVideos, Shot } from "@/types/trailer";

const LOAD_TIMEOUT_MS = 30000;

export function clipUrl(clip: string, extension: "mp4" | "jpg"): string {
  return `/clips/${clip}.${extension}`;
}

function waitFor(video: HTMLVideoElement, event: string, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timeout = AbortSignal.any([signal, AbortSignal.timeout(LOAD_TIMEOUT_MS)]);
    const fail = () => reject(new Error(`Could not load ${video.src}`));
    timeout.addEventListener("abort", fail, { once: true });
    video.addEventListener("error", fail, { once: true });
    video.addEventListener(event, () => resolve(), { once: true });
  });
}

async function loadVideo(shot: Shot, signal: AbortSignal): Promise<HTMLVideoElement> {
  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  const loaded = waitFor(video, "loadeddata", signal);
  video.src = clipUrl(shot.clip, "mp4");
  await loaded;
  const seeked = waitFor(video, "seeked", signal);
  video.currentTime = shot.start;
  await seeked;
  video.playbackRate = shot.speed;
  return video;
}

export async function loadVideos(shots: Shot[], signal: AbortSignal): Promise<ClipVideos> {
  const videos = await Promise.all(shots.map((shot) => loadVideo(shot, signal)));
  return new Map(shots.map((shot, position) => [shot.clip, videos[position]]));
}

export function releaseVideos(videos: ClipVideos): void {
  videos.forEach((video) => {
    video.pause();
    video.removeAttribute("src");
    video.load();
  });
}

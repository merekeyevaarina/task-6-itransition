import type { ClipVideos, Shot } from "@/types/trailer";

const LOAD_TIMEOUT_MS = 30000;

export function clipUrl(clip: string, extension: "mp4" | "jpg"): string {
  return `/clips/${clip}.${extension}`;
}

function waitFor(video: HTMLVideoElement, event: string, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timeout = AbortSignal.any([signal, AbortSignal.timeout(LOAD_TIMEOUT_MS)]);
    const fail = () => reject(new Error(`Could not load ${video.src}`));
    if (timeout.aborted) fail();
    timeout.addEventListener("abort", fail, { once: true });
    video.addEventListener("error", fail, { once: true });
    video.addEventListener(event, () => resolve(), { once: true });
  });
}

function createVideo(): HTMLVideoElement {
  const video = document.createElement("video");
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = "auto";
  return video;
}

async function loadVideo(video: HTMLVideoElement, shot: Shot, signal: AbortSignal): Promise<void> {
  const loaded = waitFor(video, "loadeddata", signal);
  video.src = clipUrl(shot.clip, "mp4");
  await loaded;
  const seeked = waitFor(video, "seeked", signal);
  video.currentTime = shot.start;
  await seeked;
  video.playbackRate = shot.speed;
}

function releaseVideo(video: HTMLVideoElement): void {
  video.pause();
  video.removeAttribute("src");
  video.load();
}

export async function loadVideos(shots: Shot[], signal: AbortSignal): Promise<ClipVideos> {
  const videos = shots.map(createVideo);
  try {
    await Promise.all(shots.map((shot, position) => loadVideo(videos[position], shot, signal)));
  } catch (error) {
    videos.forEach(releaseVideo);
    throw error;
  }
  return new Map(shots.map((shot, position) => [shot.clip, videos[position]]));
}

export function releaseVideos(videos: ClipVideos): void {
  videos.forEach(releaseVideo);
}

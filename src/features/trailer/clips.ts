import clips from "@/lib/clips.json";

export const getClipUrl = (clip: number) => `/clips/${clip % clips.length}.mp4`;

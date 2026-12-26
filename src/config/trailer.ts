export const OUTSIDE_SHOTS = 2;

export const SHOT_DURATION = {
  title: { min: 1.6, max: 2 },
  middle: { min: 1.2, max: 1.5 },
  finale: { min: 1.8, max: 2.2 },
} as const;

export const CLIP_START = { min: 0, max: 2 } as const;

export const PLAYBACK_SPEED = { min: 0.7, max: 1.4 } as const;

export const ZOOM = { min: 1.05, max: 1.3 } as const;

export const TEMPO = { min: 84, max: 132 } as const;

export const ROOT_NOTES = [36, 38, 39, 41, 43] as const;

export const SCALES = [
  [0, 3, 7, 10],
  [0, 3, 7, 8],
  [0, 5, 7, 10],
  [0, 1, 7, 8],
] as const;

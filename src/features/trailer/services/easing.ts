export function clamp(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function easeOut(value: number): number {
  return 1 - (1 - clamp(value)) ** 3;
}

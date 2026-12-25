export function posterBackground(trailerSeed: string): string {
  const value = parseInt(trailerSeed, 16);
  const hue = value % 360;
  const secondHue = (hue + 40 + (value % 120)) % 360;
  const angle = value % 180;

  return `linear-gradient(${angle}deg, hsl(${hue} 55% 28%), hsl(${secondHue} 60% 12%))`;
}

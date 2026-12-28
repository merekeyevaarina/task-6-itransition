export function sampleCount(average: number, random: () => number): number {
  const whole = Math.floor(average);
  return random() < average - whole ? whole + 1 : whole;
}

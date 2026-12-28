import seedrandom from "seedrandom";
import type { StreamName } from "@/types/random";

export function createStream(
  pageSeed: bigint,
  position: number,
  name: StreamName,
) {
  return seedrandom(`${pageSeed}:${position}:${name}`);
}

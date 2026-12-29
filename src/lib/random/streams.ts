import seedrandom from "seedrandom";
import type { StreamName } from "@/types/random";

export function createStream(
  locale: string,
  pageSeed: bigint,
  position: number,
  name: StreamName,
) {
  return seedrandom(`${locale}:${pageSeed}:${position}:${name}`);
}

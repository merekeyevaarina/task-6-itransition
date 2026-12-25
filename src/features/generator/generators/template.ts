import { pick } from "@/lib/random/stream";
import type { Placeholders, Random, TitleGroup } from "@/types/generator";

export function fillTemplate(
  template: string,
  random: Random,
  placeholders: Placeholders,
  words: TitleGroup["words"] = {},
): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    const create = placeholders[name];
    if (create) return create();

    const options = words[name];
    if (!options) throw new Error(`Unknown placeholder ${match}`);
    return pick(random, options);
  });
}

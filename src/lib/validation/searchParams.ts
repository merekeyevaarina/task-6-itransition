export function pickParams(params: URLSearchParams, names: string[]) {
  return Object.fromEntries(names.map((name) => [name, params.get(name) ?? undefined]));
}

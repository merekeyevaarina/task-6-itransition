import { getLocales } from "@/lib/locales";
import type { GenerationRequest } from "@/types/generation";

const SEED_PATTERN = /^\d{0,20}$/;
const PAGE_PATTERN = /^[1-9]\d{0,8}$/;
const AVERAGE_PATTERN = /^\d+(\.\d+)?$/;
const AVERAGE_MAX = 10;

function isAverage(value: string): boolean {
  return AVERAGE_PATTERN.test(value) && Number(value) <= AVERAGE_MAX;
}

export function parseGenerationRequest(
  params: URLSearchParams,
): { request: GenerationRequest } | { error: string } {
  const locale = params.get("locale") ?? "";
  const seed = params.get("seed") ?? "";
  const page = params.get("page") ?? "";
  const likes = params.get("likes") ?? "";
  const reviews = params.get("reviews") ?? "";

  if (!getLocales().some((option) => option.code === locale)) {
    return { error: "Invalid parameter: locale" };
  }
  if (!SEED_PATTERN.test(seed)) {
    return { error: "Invalid parameter: seed" };
  }
  if (!PAGE_PATTERN.test(page)) {
    return { error: "Invalid parameter: page" };
  }
  if (!isAverage(likes)) {
    return { error: "Invalid parameter: likes" };
  }
  if (!isAverage(reviews)) {
    return { error: "Invalid parameter: reviews" };
  }

  return {
    request: {
      locale,
      seed,
      page: Number(page),
      likes: Number(likes),
      reviews: Number(reviews),
    },
  };
}

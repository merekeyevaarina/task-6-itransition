import type { NextRequest } from "next/server";
import { generateMovies } from "@/lib/generateMovies";
import { parseGenerationRequest } from "@/lib/parseGenerationRequest";

export async function GET(request: NextRequest) {
  const result = parseGenerationRequest(request.nextUrl.searchParams);

  if ("error" in result) {
    return Response.json({ error: result.error }, { status: 400 });
  }

  return Response.json({ movies: generateMovies(result.request) });
}

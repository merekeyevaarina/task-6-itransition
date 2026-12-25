import { generateMovieBatch } from "@/features/generator/services/generateMovieBatch";
import { parseMovieQuery } from "@/features/generator/services/parseMovieQuery";
import { fail, ok } from "@/lib/http/responses";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  try {
    const query = parseMovieQuery(searchParams);
    return ok(generateMovieBatch(query));
  } catch (error) {
    return fail(error);
  }
}

import type { ErrorBody } from "@/types/http";
import { ApiError, InternalError } from "./errors";

export function ok<T>(data: T): Response {
  return Response.json(data);
}

export function fail(error: unknown): Response {
  if (!(error instanceof ApiError)) console.error(error);
  const { code, message, status } = error instanceof ApiError ? error : new InternalError();
  const body: ErrorBody = { error: { code, message } };
  return Response.json(body, { status });
}

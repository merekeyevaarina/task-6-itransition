import type { ErrorCode } from "@/types/http";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: ErrorCode,
  ) {
    super(message);
  }
}

export class BadRequestError extends ApiError {
  constructor(message = "Bad request") {
    super(message, 400, "bad_request");
  }
}

export class NotFoundError extends ApiError {
  constructor(message = "Not found") {
    super(message, 404, "not_found");
  }
}

export class InternalError extends ApiError {
  constructor(message = "Internal server error") {
    super(message, 500, "internal_error");
  }
}

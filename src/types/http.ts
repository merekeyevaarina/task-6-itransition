export type ErrorCode = "bad_request" | "not_found" | "internal_error";

export type ErrorBody = {
  error: {
    code: ErrorCode;
    message: string;
  };
};

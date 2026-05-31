import { badRequest } from "../httpErrors.js";

/** Wraps route payloads in the API's stable response envelope. */
export function dataResponse<T>(data: T) {
  return { data };
}

/** Parses a request body or raises the route-specific bad request code. */
export function parseOrBadRequest<T>(
  body: unknown,
  parser: (body: unknown) => T | null,
  errorCode: string,
): T {
  const input = parser(body);

  if (!input) {
    badRequest(errorCode);
  }

  return input;
}

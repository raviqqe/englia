export class HttpError extends Error {
  constructor(
    error: Error,
    public readonly statusCode: number,
  ) {
    super(error.message, { cause: error.cause });
  }
}

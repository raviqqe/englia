export class HttpError extends Error {
  readonly statusCode: number;

  constructor(error: Error, statusCode: number) {
    super(error.message, { cause: error.cause });

    this.statusCode = statusCode;
  }
}

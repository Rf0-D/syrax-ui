export class ServerRequestError extends Error {
  readonly code: number;

  readonly data: unknown;

  constructor(
    message: string,
    code: number,
    data: unknown = null
  ) {
    super(message);

    this.name = "ServerRequestError";
    this.code = code;
    this.data = data;
  }
}

export class ServerRequestAuthError
  extends ServerRequestError {
  constructor(
    message = "Authentication required."
  ) {
    super(message, 401);

    this.name = "ServerRequestAuthError";
  }
}
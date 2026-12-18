export const WORKS_ERROR_CODES = Object.freeze({
  MISSING_API_URL: "MISSING_API_URL",
  HTTP_ERROR: "HTTP_ERROR",
  INVALID_RESPONSE: "INVALID_RESPONSE",
  NETWORK_ERROR: "NETWORK_ERROR",
});

export class WorksServiceError extends Error {
  constructor(code, message, { status = null, context = null, cause = null } = {}) {
    super(message, cause ? { cause } : undefined);
    this.name = "WorksServiceError";
    this.code = code;
    this.status = status;
    this.context = context;
    this.cause = cause;
  }
}

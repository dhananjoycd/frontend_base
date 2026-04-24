import type {
  ApiError,
  ApiErrorSource,
  NormalizedError,
  ValidationErrorResponse,
} from "@/types/api";

function isValidationErrorResponse(value: unknown): value is ValidationErrorResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "message" in value &&
    "errors" in value
  );
}

function isApiError(value: unknown): value is ApiError {
  return (
    typeof value === "object" &&
    value !== null &&
    "success" in value &&
    (value as ApiError).success === false &&
    "message" in value
  );
}

function mapErrorSourcesToFieldErrors(
  errorSources: ApiErrorSource[] | undefined,
): Record<string, string[]> | undefined {
  if (!errorSources || errorSources.length === 0) {
    return undefined;
  }

  return errorSources.reduce<Record<string, string[]>>((accumulator, item) => {
    if (!item.path) {
      return accumulator;
    }

    const existingMessages = accumulator[item.path] ?? [];

    accumulator[item.path] = [...existingMessages, item.message];

    return accumulator;
  }, {});
}

export function normalizeError(
  error: unknown,
  fallbackMessage = "Something went wrong.",
): NormalizedError {
  if (isValidationErrorResponse(error)) {
    return {
      message: error.message,
      code: error.code,
      status: error.status,
      fieldErrors: error.errors,
      cause: error,
    };
  }

  if (isApiError(error)) {
    return {
      message: error.message,
      code: error.code ?? error.meta?.code,
      status: error.status,
      fieldErrors: error.details ?? mapErrorSourcesToFieldErrors(error.errorSources),
      requestId: error.meta?.requestId,
      cause: error,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message || fallbackMessage,
      cause: error,
    };
  }

  return {
    message: fallbackMessage,
    cause: error,
  };
}

export function createHttpError(status: number, body?: unknown): NormalizedError {
  const normalized = normalizeError(body, "Request failed.");

  return {
    ...normalized,
    status,
  };
}

export function createUnavailableIntegrationError(
  message: string,
  code = "BACKEND_NOT_IMPLEMENTED",
): NormalizedError {
  return {
    message,
    code,
    status: 501,
  };
}

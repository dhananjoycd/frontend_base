import { createUnavailableIntegrationError } from "@/lib/api/errors";

export function rejectMissingBackendEndpoint<T>(message: string): Promise<T> {
  return Promise.reject(createUnavailableIntegrationError(message));
}

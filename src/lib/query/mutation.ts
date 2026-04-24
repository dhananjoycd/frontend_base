import type { NormalizedError } from "@/types/api";
import { normalizeError } from "@/lib/api/errors";

export async function runMutation<T>(
  operation: () => Promise<T>,
): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    throw normalizeError(error) as NormalizedError;
  }
}

import { AppError } from "@/lib/app-error";
import { failureResponse } from "@/lib/api-response";

export function withApiErrors<TArgs extends unknown[]>(
  handler: (...args: TArgs) => Promise<Response>,
): (...args: TArgs) => Promise<Response> {
  return async (...args: TArgs) => {
    try {
      return await handler(...args);
    } catch (error) {
      if (error instanceof AppError) {
        return failureResponse(error.code, error.message, error.status, error.details);
      }

      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "P2002"
      ) {
        return failureResponse(
          "UNIQUE_CONSTRAINT_CONFLICT",
          "A record with one of these values already exists.",
          409,
        );
      }

      console.error("[portfolio-api]", error);
      return failureResponse(
        "INTERNAL_SERVER_ERROR",
        "An unexpected error occurred.",
        500,
      );
    }
  };
}

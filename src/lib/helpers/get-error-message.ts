export function getErrorMessage(error: unknown, fallback = "Something went wrong") {
  if (error instanceof Error && error.name !== "TypeError" && error.message) {
    return error.message;
  }
  return fallback;
}
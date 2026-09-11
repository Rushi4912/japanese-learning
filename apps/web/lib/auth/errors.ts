const AUTH_ERROR_MESSAGES: Record<string, string> = {
  "Invalid login credentials":
    "Email or password is incorrect. Check both and try again.",
  "User already registered":
    "An account with this email already exists. Try signing in instead.",
  "Password should be at least 6 characters":
    "Password must be at least 6 characters.",
  "Unable to validate email address: invalid format":
    "Enter a valid email address.",
  "Email not confirmed":
    "Confirm your email before signing in. Check your inbox for the link.",
  "Signup requires a valid password":
    "Enter a password with at least 6 characters.",
};

export function getAuthErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return AUTH_ERROR_MESSAGES[error.message] ?? error.message;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return AUTH_ERROR_MESSAGES[error.message] ?? error.message;
  }

  return "Something went wrong. Please try again.";
}

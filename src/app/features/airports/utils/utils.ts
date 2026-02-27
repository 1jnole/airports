type HasMessage = { message: string };

function hasMessage(value: unknown): value is HasMessage {
  return (
    typeof value === 'object' && value !== null && 'message' in value && typeof (value as Record<string, unknown>)['message'] === 'string'
  );
}

export function toErrorMessage(err: unknown, fallback: string): string {
  if (hasMessage(err) && err.message.trim()) {
    return err.message;
  }
  return fallback;
}

export function normalizeKey(key: string | null): string {
  return (key ?? '').trim().toUpperCase();
}

import { Injectable } from '@angular/core';
import { AuthSession } from '@features/auth/domain/interfaces/auth-session.interface';

const AUTH_SESSION_KEY = 'auth_session';

@Injectable({ providedIn: 'root' })
export class AuthSessionService {
  load(): AuthSession | null {
    try {
      const stored = sessionStorage.getItem(AUTH_SESSION_KEY);
      if (!stored) {
        return null;
      }
      const parsed = JSON.parse(stored) as unknown;
      if (this.isValidSession(parsed)) {
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  }

  save(session: AuthSession): void {
    sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
  }

  clear(): void {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
  }

  private isValidSession(value: unknown): value is AuthSession {
    if (typeof value !== 'object' || value === null) {
      return false;
    }

    const v = value as Record<string, unknown>;
    return typeof v['username'] === 'string' && typeof v['securityKey'] === 'string';
  }
}

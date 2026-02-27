import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { AuthSession } from '../../domain/interfaces/auth-session.interface';
import { AuthSessionService } from '../services/auth-session.service';

interface AuthState {
  session: AuthSession | null;
}

const initialState: AuthState = {
  session: null,
};

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed((store) => ({
    isLoggedIn: computed(() => store.session() !== null),
    username: computed(() => store.session()?.username ?? null),
    securityKey: computed(() => store.session()?.securityKey ?? null),
  })),
  withMethods((store, authSessionService = inject(AuthSessionService)) => ({
    login(username: string, securityKey: string): void {
      const u = username.trim();
      const k = securityKey.trim();

      if (!u || !k) {
        return;
      }

      const session: AuthSession = { username: u, securityKey: k };
      authSessionService.save(session);
      patchState(store, { session });
    },

    logout(): void {
      authSessionService.clear();
      patchState(store, { session: null });
    },

    hydrateFromStorage(): void {
      patchState(store, { session: authSessionService.load() });
    },
  })),
);

import { Injectable, inject, Signal } from '@angular/core';
import { AuthStore } from '../store/auth.store';

@Injectable({ providedIn: 'root' })
export class AuthFacade {
  private readonly store = inject(AuthStore);

  readonly isLoggedIn: Signal<boolean> = this.store.isLoggedIn;
  readonly username: Signal<string | null> = this.store.username;
  readonly securityKey: Signal<string | null> = this.store.securityKey;

  login(username: string, securityKey: string): void {
    this.store.login(username, securityKey);
  }

  logout(): void {
    this.store.logout();
  }

  hydrateFromStorage(): void {
    this.store.hydrateFromStorage();
  }
}

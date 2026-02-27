import { inject } from '@angular/core';
import { AuthFacade } from './facade/auth.facade';

export function hydrateAuthSession() {
  const auth = inject(AuthFacade);
  return auth.hydrateFromStorage();
}

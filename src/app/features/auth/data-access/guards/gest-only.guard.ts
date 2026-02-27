import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthFacade } from '../facade/auth.facade';

export const guestOnlyGuard: CanActivateFn = (route) => {
  const auth = inject(AuthFacade);
  const router = inject(Router);

  if (!auth.isLoggedIn()) {
    return true;
  }

  const returnUrl = route.queryParamMap.get('returnUrl');
  const target = returnUrl?.startsWith('/') ? returnUrl : '/airports';

  return router.parseUrl(target);
};

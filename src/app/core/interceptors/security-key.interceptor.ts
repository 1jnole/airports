import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { SECURITY_KEY_ACCESSOR } from './security-key.token';

export const securityKeyInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url.includes('/assets/')) {
    return next(req);
  }

  const getSecurityKey = inject(SECURITY_KEY_ACCESSOR, { optional: true });
  const securityKey = getSecurityKey?.();

  if (!securityKey) {
    return next(req);
  }

  return next(
    req.clone({
      setHeaders: { securityKey },
    }),
  );
};

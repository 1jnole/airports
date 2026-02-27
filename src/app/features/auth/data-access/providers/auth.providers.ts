import { inject, makeEnvironmentProviders } from '@angular/core';
import { SECURITY_KEY_ACCESSOR, SecurityKeyAccessor } from '@core/interceptors/security-key.token';
import { AuthFacade } from '../facade/auth.facade';

function securityKeyAccessorFactory(): SecurityKeyAccessor {
  const facade = inject(AuthFacade);
  return () => facade.securityKey();
}

export function provideSecurityKeyAccessor() {
  return makeEnvironmentProviders([{ provide: SECURITY_KEY_ACCESSOR, useFactory: securityKeyAccessorFactory }]);
}

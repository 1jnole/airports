import { ApplicationConfig, provideAppInitializer, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app.routes';
import { environment } from '@environments/environment';
import { provideApiBaseUrl } from '@core/api/api-base-url.token';
import { securityKeyInterceptor } from '@core/interceptors/security-key.interceptor';
import { hydrateAuthSession } from '@features/auth/data-access/auth.initializer';
import { provideSecurityKeyAccessor } from '@features/auth/data-access/providers/auth.providers';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideApiBaseUrl(environment.apiUrl),
    provideSecurityKeyAccessor(),
    provideHttpClient(withInterceptors([securityKeyInterceptor])),
    provideAnimations(),
    provideAppInitializer(hydrateAuthSession),
  ],
};

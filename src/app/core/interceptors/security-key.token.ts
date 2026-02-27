import { InjectionToken } from '@angular/core';

/**
 * Abstraction for retrieving the current security key without coupling core to auth feature state.
 */
export type SecurityKeyAccessor = () => string | null;

export const SECURITY_KEY_ACCESSOR = new InjectionToken<SecurityKeyAccessor>('SECURITY_KEY_ACCESSOR');

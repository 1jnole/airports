import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { AirportsFacade } from '@features/airports/data-access/facade/airports.facade';
import { normalizeKey } from '@features/airports/utils/utils';

export const airportDetailResolver: ResolveFn<void> = (route): void => {
  const facade = inject(AirportsFacade);
  const key = normalizeKey(route.paramMap.get('key'));

  if (key) {
    facade.loadAirportDetail(key);
  }
};

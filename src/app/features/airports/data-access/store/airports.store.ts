import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { catchError, distinctUntilChanged, EMPTY, exhaustMap, filter, finalize, map, pipe, tap } from 'rxjs';
import { AirportListItem, AirportDetail } from '@features/airports/domain/interfaces/airport.interface';
import { toErrorMessage, normalizeKey } from '@features/airports/utils/utils';
import { AirportsApi } from '@features/airports/data-access/api/airports.api';

interface AirportsState {
  airports: AirportListItem[];
  selectedAirport: AirportDetail | null;
  loadingList: boolean;
  loadingDetail: boolean;
  error: string | null;
}

const initialState: AirportsState = {
  airports: [],
  selectedAirport: null,
  loadingList: false,
  loadingDetail: false,
  error: null,
};

export const AirportsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed((store) => ({
    loading: computed(() => store.loadingList() || store.loadingDetail()),
    hasAirports: computed(() => store.airports().length > 0),
  })),

  withMethods((store, api = inject(AirportsApi)) => {
    const loadAirports = rxMethod<void>(
      pipe(
        tap(() => patchState(store, { loadingList: true, error: null })),
        exhaustMap(() =>
          api.getAllAirports().pipe(
            tap((airports) => patchState(store, { airports })),
            catchError((err) => {
              patchState(store, { error: toErrorMessage(err, 'Error loading airports') });
              return EMPTY;
            }),
            finalize(() => patchState(store, { loadingList: false })),
          ),
        ),
      ),
    );

    const loadAirportDetail = rxMethod<string>(
      pipe(
        map(normalizeKey),
        filter((key) => key.length > 0),
        distinctUntilChanged(),
        exhaustMap((key) => {
          patchState(store, {
            loadingDetail: true,
            error: null,
            selectedAirport: null,
          });

          return api.getAirportDetail(key).pipe(
            tap({
              next: (airport: AirportDetail) => patchState(store, { selectedAirport: airport }),
              error: (err: unknown) =>
                patchState(store, {
                  error: toErrorMessage(err, 'Error loading airport detail'),
                }),
            }),
            catchError(() => EMPTY),
            finalize(() => patchState(store, { loadingDetail: false })),
          );
        }),
      ),
    );

    return {
      loadAirports,
      loadAirportDetail,
      clearSelected(): void {
        patchState(store, { selectedAirport: null, error: null, loadingDetail: false });
      },
    };
  }),
);

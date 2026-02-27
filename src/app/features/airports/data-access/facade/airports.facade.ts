import { Injectable, inject, Signal } from '@angular/core';
import { AirportDetail, AirportListItem } from '@features/airports/domain/interfaces/airport.interface';
import { AirportsStore } from '@features/airports/data-access/store/airports.store';

@Injectable({ providedIn: 'root' })
export class AirportsFacade {
  private readonly store = inject(AirportsStore);

  readonly airports: Signal<AirportListItem[]> = this.store.airports;
  readonly selectedAirport: Signal<AirportDetail | null> = this.store.selectedAirport;

  readonly loading: Signal<boolean> = this.store.loading;
  readonly loadingList: Signal<boolean> = this.store.loadingList;
  readonly loadingDetail: Signal<boolean> = this.store.loadingDetail;

  readonly error: Signal<string | null> = this.store.error;

  loadAirports(): void {
    this.store.loadAirports();
  }

  loadAirportDetail(key: string): void {
    this.store.loadAirportDetail(key);
  }
}

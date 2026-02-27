import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection, signal, WritableSignal } from '@angular/core';
import { AirportsFacade } from './airports.facade';
import { AirportDetail, AirportListItem } from '@features/airports/domain/interfaces/airport.interface';
import { AirportsStore } from '@features/airports/data-access/store/airports.store';

interface AirportsStoreSpy {
  airports: WritableSignal<AirportListItem[]>;
  selectedAirport: WritableSignal<AirportDetail | null>;

  loading: WritableSignal<boolean>;
  loadingList: WritableSignal<boolean>;
  loadingDetail: WritableSignal<boolean>;

  error: WritableSignal<string | null>;

  loadAirports: jasmine.Spy;
  loadAirportDetail: jasmine.Spy;
}

describe('AirportsFacade', () => {
  let service: AirportsFacade;
  let storeSpy: AirportsStoreSpy;

  beforeEach(() => {
    storeSpy = {
      airports: signal<AirportListItem[]>([]),
      selectedAirport: signal<AirportDetail | null>(null),

      loading: signal(false),
      loadingList: signal(false),
      loadingDetail: signal(false),

      error: signal<string | null>(null),

      loadAirports: jasmine.createSpy('loadAirports'),
      loadAirportDetail: jasmine.createSpy('loadAirportDetail'),
    };

    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), AirportsFacade, { provide: AirportsStore, useValue: storeSpy }],
    });

    service = TestBed.inject(AirportsFacade);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should expose signals from the store', () => {
    expect(service.airports()).toEqual(storeSpy.airports());
    expect(service.selectedAirport()).toEqual(storeSpy.selectedAirport());

    expect(service.loading()).toBe(storeSpy.loading());
    expect(service.loadingList()).toBe(storeSpy.loadingList());
    expect(service.loadingDetail()).toBe(storeSpy.loadingDetail());

    expect(service.error()).toBe(storeSpy.error());
  });

  it('should call store.loadAirports when loadAirports is called', () => {
    service.loadAirports();
    expect(storeSpy.loadAirports).toHaveBeenCalledTimes(1);
  });

  it('should call store.loadAirportDetail(key) when loadAirportDetail is called', () => {
    service.loadAirportDetail('MAD');
    expect(storeSpy.loadAirportDetail).toHaveBeenCalledWith('MAD');
  });
});

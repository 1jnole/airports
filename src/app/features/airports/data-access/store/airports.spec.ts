import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { of, throwError } from 'rxjs';
import { AirportsStore } from './airports.store';
import { AirportsApi } from '@features/airports/data-access/api/airports.api';
import { AirportDetail, AirportListItem } from '@features/airports/domain/interfaces/airport.interface';
import { toErrorMessage } from '@features/airports/utils/utils';

type AirportsStoreType = InstanceType<typeof AirportsStore>;

describe('AirportsStore', () => {
  let store: AirportsStoreType;
  let apiSpy: jasmine.SpyObj<AirportsApi>;

  const mockAirports: AirportListItem[] = [
    { key: 'MAD', name: 'Madrid Barajas', country: 'Spain', city: 'Madrid' },
    { key: 'BCN', name: 'Barcelona El Prat', country: 'Spain', city: 'Barcelona' },
  ];

  const mockDetailMAD: AirportDetail = {
    key: 'MAD',
    name: 'Adolfo Suárez Madrid–Barajas',
    country: 'Spain',
    city: 'Madrid',
    owner: 'Aena',
    build: '1931',
    image: 'assets/img/Img.png',
  };

  beforeEach(() => {
    apiSpy = jasmine.createSpyObj<AirportsApi>('AirportsApi', ['getAllAirports', 'getAirportDetail']);

    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), AirportsStore, { provide: AirportsApi, useValue: apiSpy }],
    });

    store = TestBed.inject(AirportsStore);
  });

  it('loadAirports should store airports on success', () => {
    apiSpy.getAllAirports.and.returnValue(of(mockAirports));

    store.loadAirports();

    expect(apiSpy.getAllAirports).toHaveBeenCalledTimes(1);
    expect(store.airports()).toEqual(mockAirports);
    expect(store.error()).toBeNull();
    expect(store.loadingList()).toBeFalse();
    expect(store.hasAirports()).toBeTrue();
  });

  it('loadAirports should set error on failure', () => {
    const err = new Error('Network error');
    apiSpy.getAllAirports.and.returnValue(throwError(() => err));

    store.loadAirports();

    expect(apiSpy.getAllAirports).toHaveBeenCalledTimes(1);
    expect(store.airports()).toEqual([]);
    expect(store.loadingList()).toBeFalse();
    expect(store.error()).toBe(toErrorMessage(err, 'Error loading airports'));
  });

  it('loadAirportDetail should normalize key and set selectedAirport on success', () => {
    apiSpy.getAirportDetail.and.returnValue(of(mockDetailMAD));

    store.loadAirportDetail('  mad  ');

    expect(apiSpy.getAirportDetail).toHaveBeenCalledTimes(1);
    expect(apiSpy.getAirportDetail).toHaveBeenCalledWith('MAD');
    expect(store.selectedAirport()).toEqual(mockDetailMAD);
    expect(store.error()).toBeNull();
    expect(store.loadingDetail()).toBeFalse();
  });

  it('loadAirportDetail should NOT call API again for same key (after normalization)', () => {
    apiSpy.getAirportDetail.and.returnValue(of(mockDetailMAD));

    store.loadAirportDetail('mad');
    store.loadAirportDetail('MAD');

    expect(apiSpy.getAirportDetail).toHaveBeenCalledTimes(1);
    expect(apiSpy.getAirportDetail).toHaveBeenCalledWith('MAD');
  });

  it('clearSelected should reset selectedAirport + error + loadingDetail', () => {
    apiSpy.getAirportDetail.and.returnValue(of(mockDetailMAD));

    store.loadAirportDetail('MAD');
    expect(store.selectedAirport()).toEqual(mockDetailMAD);

    store.clearSelected();

    expect(store.selectedAirport()).toBeNull();
    expect(store.error()).toBeNull();
    expect(store.loadingDetail()).toBeFalse();
  });
});

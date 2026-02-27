import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AirportsApi } from './airports.api';
import { AirportDetail, AirportListItem } from '@features/airports/domain/interfaces/airport.interface';
import { environment } from '@environments/environment';
import { provideApiBaseUrl } from '@core/api/api-base-url.token';

describe('AirportsApi', () => {
  let api: AirportsApi;
  let httpMock: HttpTestingController;

  const baseUrl = environment.apiUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideApiBaseUrl(baseUrl),
        provideHttpClient(),
        provideHttpClientTesting(),
        AirportsApi,
      ],
    });

    api = TestBed.inject(AirportsApi);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(api).toBeTruthy();
  });

  it('should GET all airports from /allAirports', () => {
    const mockAirports: AirportListItem[] = [
      { key: 'MAD', name: 'Madrid Barajas', country: 'Spain', city: 'Madrid' },
      { key: 'BCN', name: 'Barcelona El Prat', country: 'Spain', city: 'Barcelona' },
    ];

    api.getAllAirports().subscribe((result) => {
      expect(result).toEqual(mockAirports);
    });

    const req = httpMock.expectOne(`${baseUrl}/allAirports`);
    expect(req.request.method).toBe('GET');

    req.flush(mockAirports);
  });

  it('should POST airport detail to /airport with { key } body', () => {
    const mockDetail: AirportDetail = {
      key: 'MAD',
      name: 'Madrid Barajas',
      country: 'Spain',
      city: 'Madrid',
      owner: 'Aena',
      build: '1931',
      image: 'assets/img/Img.png',
    };

    api.getAirportDetail('MAD').subscribe((result) => {
      expect(result).toEqual(mockDetail);
    });

    const req = httpMock.expectOne(`${baseUrl}/airport`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ key: 'MAD' });

    req.flush(mockDetail);
  });
});

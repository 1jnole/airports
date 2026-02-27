import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AirportListItem, AirportDetail } from '@features/airports/domain/interfaces/airport.interface';
import { API_BASE_URL } from '@core/api/api-base-url.token';

@Injectable({ providedIn: 'root' })
export class AirportsApi {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  getAllAirports(): Observable<AirportListItem[]> {
    return this.http.get<AirportListItem[]>(`${this.baseUrl}/allAirports`);
  }

  getAirportDetail(key: string): Observable<AirportDetail> {
    return this.http.post<AirportDetail>(`${this.baseUrl}/airport`, { key });
  }
}

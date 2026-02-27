import { Routes } from '@angular/router';
import { airportDetailResolver } from '@features/airports/data-access/resolvers/airport-detail.resolver';

export const AIRPORTS_ROUTES: Routes = [
  {
    path: '',
    data: { showBackButton: false },
    loadComponent: () => import('@features/airports/pages/airports-list-page/airports-list-page').then((m) => m.AirportsListPage),
  },
  {
    path: ':key',
    data: { showBackButton: true },
    resolve: { resolver: airportDetailResolver },
    loadComponent: () => import('@features/airports/pages/airport-detail-page/airport-detail-page').then((m) => m.AirportDetailPage),
  },
];

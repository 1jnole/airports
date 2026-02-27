import { Routes } from '@angular/router';
import { authGuard } from '@features/auth/data-access/guards/auth.guard';
import { guestOnlyGuard } from '@features/auth/data-access/guards/gest-only.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'airports' },
  {
    path: 'login',
    canActivate: [guestOnlyGuard],
    loadComponent: () => import('@features/auth/pages/login-page/login-page').then((m) => m.LoginPage),
  },
  {
    path: '',
    canMatch: [authGuard],
    loadComponent: () => import('@core/layout/app-layout/app-layout').then((m) => m.AppLayout),
    children: [
      {
        path: 'airports',
        loadChildren: () => import('@features/airports/airports.routes').then((m) => m.AIRPORTS_ROUTES),
      },
    ],
  },
  { path: '**', redirectTo: 'airports' },
];

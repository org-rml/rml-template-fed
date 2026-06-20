import { Routes } from '@angular/router';

export const ERROR_ROUTES: Routes = [
  {
    path: ':status',
    loadComponent: () => import('./error-page/error-page.component').then((m) => m.ErrorPageComponent),
  },
  { path: '**', redirectTo: '500' },
];

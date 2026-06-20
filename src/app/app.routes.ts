import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  {
    path: 'login',
    title: 'Login',
    loadComponent: () => import('./views/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: '',
    loadComponent: () => import('./layout/default-layout/layout.component').then((m) => m.LayoutComponent),
    canActivateChild: [authGuard],
    children: [
      {
        path: 'home',
        title: 'Home',
        loadComponent: () => import('./views/home/home.component').then((m) => m.HomeComponent),
      },
      // @todo: Adicione as rotas da sua aplicação aqui
    ],
  },
  {
    path: 'erro',
    title: 'Erro',
    loadChildren: () => import('./core/error/error.routes').then((m) => m.ERROR_ROUTES),
  },
  { path: '**', redirectTo: 'erro/404' },
];

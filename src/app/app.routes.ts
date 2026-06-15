import { Routes } from '@angular/router';
import { authGuard } from './login/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('../app/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard').then(m => m.DashboardComponent),
    canActivate: [authGuard]
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
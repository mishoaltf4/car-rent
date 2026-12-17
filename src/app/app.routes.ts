import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', loadComponent: () => import('./features/home/home').then((m) => m.Home) },
  { path: 'cars', loadComponent: () => import('./features/cars/cars').then((m) => m.Cars) },
  {
    path: 'cars/:id',
    loadComponent: () => import('./features/car-detail/car-detail').then((m) => m.CarDetail),
  },
];

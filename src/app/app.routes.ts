import { Routes } from '@angular/router';
import { seatSelectedGuard } from './pages/seat-selection/guards/seat-selected.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login)
  },

  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard').then(m => m.Dashboard)
  },

  {
    path: 'book/:id',
    loadComponent: () =>
      import('./pages/booking/booking').then(m => m.Booking)
  },

  {
    path: 'seats/:showId',
    loadComponent: () =>
      import(
        './pages/seat-selection/seat-selection-page/seat-selection-page.component'
      ).then(m => m.SeatSelectionPageComponent)
    },
  {
  path: 'dashboard',
  loadComponent: () =>
    import('./pages/dashboard/dashboard').then(m => m.Dashboard)
},
 {
    path: 'movies',
    loadComponent: () =>
      import('./pages/movies/movies.component').then(m => m.MoviesComponent)
  },

  {
    path: 'payment',
    loadComponent: () =>
      import('./pages/payment/payment.component')
        .then(m => m.PaymentComponent),
    canActivate: [seatSelectedGuard]
  },

  { path: '**', redirectTo: '/login' }
];

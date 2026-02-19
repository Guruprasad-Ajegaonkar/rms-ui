import { Routes } from '@angular/router';
import { seatSelectedGuard } from './pages/seat-selection/guards/seat-selected.guard';
import { PaymentSuccess } from './payment-success/payment-success';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login)
  },

  {
    path: 'layout',
    loadComponent: () =>
      import('./pages/layout/layout.component').then(m => m.LayoutComponent),
    children: [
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
        path: 'movie-details/:id',
        loadComponent: () =>
          import('./pages/movie-details/movie-details').then(m => m.MovieDetails)
      },
      // {
      //   path: 'book/:id',
      //   loadComponent: () =>
      //     import('./pages/booking/booking').then(m => m.Booking)
      // },
      {
        path: 'movies/:city/:movieSlug/buytickets/:movieId',
        loadComponent: () =>
          import('./pages/theater/buy-tickets/buy-tickets').then(m => m.BuyTicketsComponent)
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: 'payment',
    loadComponent: () =>
      import('./pages/payment/payment.component')
        .then(m => m.PaymentComponent),
    canActivate: [seatSelectedGuard]
  },
   {
    path: 'seats/:showId',
    loadComponent: () =>
      import(
        './pages/seat-selection/seat-selection-page/seat-selection-page.component'
      ).then(m => m.SeatSelectionPageComponent)
    },
      {
    path: 'payment-mode',
    loadComponent: () =>
    import('./pages/payment-mode/payment-mode')
      .then(m => m.PaymentModeComponent)
  },
  
   {
    path: 'seats/:showId',
    loadComponent: () =>
      import(
        './pages/seat-selection/seat-selection-page/seat-selection-page.component'
      ).then(m => m.SeatSelectionPageComponent)
    },

      {
    path: 'payment',
    loadComponent: () =>
      import('./pages/payment/payment.component').then(m => m.PaymentComponent),
    canActivate: [seatSelectedGuard]
  
  },
  { path:'payment-success', component:PaymentSuccess  },
   
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: '**',
    redirectTo: 'login'
  },
];

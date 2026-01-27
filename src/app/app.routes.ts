import { Routes } from '@angular/router';
// ❌ REMOVE THIS WRONG LINE:
// import { NavbarComponent } from './pages/Dashboard-home/navbar.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { 
    path: 'login', 
    loadComponent: () => import('./pages/login/login').then(m => m.Login)
  },

{ 
    path: 'dashboard-home', 
    loadComponent: () => import('./pages/Dashboard-home/dashboard-home.component').then(m => m.DashboardHomeComponent)  // ✅ CORRECTED
  },

  { 
    path: 'dashboard', 
    loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.Dashboard)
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
    path: 'book/:id', 
    loadComponent: () => import('./pages/booking/booking').then(m => m.Booking)
  },
  { path: '**', redirectTo: '/login' }  // ✅ ADDED MISSING COMMA
];

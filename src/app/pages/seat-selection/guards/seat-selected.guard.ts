import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
 
export const seatSelectedGuard: CanActivateFn = () => {
  const router = inject(Router);
 
  try {
    const seatsRaw = sessionStorage.getItem('selectedSeats');
    const seats = seatsRaw ? JSON.parse(seatsRaw) : [];
 
    if (Array.isArray(seats) && seats.length > 0) {
      return true;
    }
 
    // If no selected seats, redirect
    router.navigate(['/dashboard']);
    return false;
  } catch (e) {
    router.navigate(['/dashboard']);
    return false;
  }
};
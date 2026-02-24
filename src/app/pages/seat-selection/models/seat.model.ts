// src/app/pages/seat-selection/models/seat.model.ts
export interface Seat {
  id: number;
  status: 'AVAILABLE' | 'BOOKED' | 'SELECTED';
  // optionally add row/number if you want:
  // row?: string;
  // number?: number;
}

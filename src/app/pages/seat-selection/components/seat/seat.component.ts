import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

export type SeatStatus = 'AVAILABLE' | 'SELECTED' | 'BOOKED' | 'LOCKED';
export type SeatType = 'SILVER' | 'GOLD' | 'RECLINER';

export interface SeatUI {
  seatId: string; // A1
  row: string;    // A
  number: number; // 1
  price: number;
  status: SeatStatus;
  type: SeatType;
}

@Component({
  selector: 'app-seat',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './seat.component.html',
  styleUrls: ['./seat.component.css'],
})
export class SeatComponent {

  @Input({ required: true }) seat!: SeatUI;
  @Output() seatClick = new EventEmitter<SeatUI>();

  // 🔥 CLEAN CLASS BUILDER
  get seatClasses(): string {
    return [
      'seat',
      this.seat.status.toLowerCase(),
      this.seat.type.toLowerCase()
    ].join(' ');
  }

  // 🔥 disable booked & locked
  get isDisabled(): boolean {
    return this.seat.status === 'BOOKED' || this.seat.status === 'LOCKED';
  }

  onClick(): void {
    if (this.isDisabled) return;
    this.seatClick.emit(this.seat);
  }
}

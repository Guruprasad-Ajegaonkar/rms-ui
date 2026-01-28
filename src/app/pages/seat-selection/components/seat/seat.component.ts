import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
 
export type SeatStatus = 'AVAILABLE' | 'SELECTED' | 'BOOKED' | 'LOCKED';
export type SeatType = 'SILVER' | 'GOLD' | 'RECLINER';
 
export interface SeatUI {
  id: string;          // unique id for seat
  rowLabel: string;    // A, B, C
  seatNumber: number;  // 1,2,3...
  label: string;       // A1, A2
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
 
  // click seat -> emit seat so parent can update status
  @Output() seatClick = new EventEmitter<SeatUI>();
 
  get isDisabled(): boolean {
    return this.seat.status === 'BOOKED' || this.seat.status === 'LOCKED';
  }
 
  onClick(): void {
    if (this.isDisabled) return;
    this.seatClick.emit(this.seat);
  }
}
 
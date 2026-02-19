import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SeatUI } from '../seat/seat.component';
 
@Component({
  selector: 'app-seat-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './seat-summary.component.html',
  styleUrls: ['./seat-summary.component.css'],
})
export class SeatSummaryComponent {
  @Input() selectedSeats: SeatUI[] = [];
  @Input() totalAmount: number = 0;
 
  @Output() proceed = new EventEmitter<void>();
 
  get selectedSeatLabels(): string {
    return (this.selectedSeats || []).map(s => s.seatId).join(', ');
  }
 
  onProceed(): void {
    if (!this.selectedSeats || this.selectedSeats.length === 0) return;
    this.proceed.emit();
  }
}
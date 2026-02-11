import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SeatComponent, SeatUI } from '../seat/seat.component';
 
export interface SeatSection {
  type: 'SILVER' | 'GOLD' | 'RECLINER';
  title: string;
  price: number;
  rows: SeatUI[][];
}
 
@Component({
  selector: 'app-seat-grid',
  standalone: true,
  imports: [CommonModule, SeatComponent],
  templateUrl: './seat-grid.component.html',
  styleUrls: ['./seat-grid.component.css'],
})
export class SeatGridComponent {
 
  @Input() sections: SeatSection[] = [];
  @Output() selectedSeatsChange = new EventEmitter<SeatUI[]>();
 
  selectedSeats: SeatUI[] = [];
 
  onSeatClick(seat: SeatUI): void {
 
    if (seat.status === 'BOOKED' || seat.status === 'LOCKED') {
      return;
    }
 
    // Toggle selection
    seat.status = seat.status === 'SELECTED' ? 'AVAILABLE' : 'SELECTED';
 
    this.refreshSelectedSeats();
  }
 
  private refreshSelectedSeats(): void {
 
    const allSeats: SeatUI[] = [];
 
    for (const section of this.sections) {
      for (const row of section.rows) {
        for (const seat of row) {
          allSeats.push(seat);
        }
      }
    }
 
    this.selectedSeats = allSeats.filter(s => s.status === 'SELECTED');
 
    this.selectedSeatsChange.emit(this.selectedSeats);
  }
}
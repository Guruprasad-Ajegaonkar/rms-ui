import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { SeatComponent, SeatUI } from '../seat/seat.component';
 
export interface SeatSection {
  type: 'SILVER' | 'GOLD' | 'RECLINER';
  price: number;
  title: string; // "SILVER"
  rows: SeatUI[][]; // each row = list of seats
}
 
@Component({
  selector: 'app-seat-grid',
  standalone: true,
  imports: [CommonModule, SeatComponent],
  templateUrl: './seat-grid.component.html',
  styleUrls: ['./seat-grid.component.css'],
})
export class SeatGridComponent implements OnInit {
  @Input() sections: SeatSection[] = [];
 
  // emits when seat selection changes
  @Output() selectedSeatsChange = new EventEmitter<SeatUI[]>();
 
  selectedSeats: SeatUI[] = [];
 
  ngOnInit(): void {
    // if no sections passed from parent, create dummy layout for UI testing
    if (!this.sections || this.sections.length === 0) {
      this.sections = this.createDummyLayout();
    }
 
    // initialize selected seats
    this.refreshSelectedSeats();
  }
 
  onSeatClicked(seat: SeatUI): void {
    // ignore BOOKED/LOCKED (SeatComponent already prevents but extra safety)
    if (seat.status === 'BOOKED' || seat.status === 'LOCKED') return;
 
    // toggle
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
 
  // ======= Dummy BookMyShow type layout =======
  private createDummyLayout(): SeatSection[] {
    return [
      {
        type: 'SILVER',
        price: 180,
        title: 'SILVER',
        rows: this.buildRows('A', 4, 14, 180, 'SILVER'),
      },
      {
        type: 'GOLD',
        price: 240,
        title: 'GOLD',
        rows: this.buildRows('E', 4, 16, 240, 'GOLD'),
      },
      {
        type: 'RECLINER',
        price: 360,
        title: 'RECLINER',
        rows: this.buildRows('I', 2, 10, 360, 'RECLINER'),
      },
    ];
  }
 
  /**
   * startRowLabel: A
   * rowCount: 4 -> A B C D
   * seatsPerRow: 14 -> 1..14
   */
  private buildRows(
    startRowLabel: string,
    rowCount: number,
    seatsPerRow: number,
    price: number,
    type: SeatSection['type']
  ): SeatUI[][] {
    const rows: SeatUI[][] = [];
    const startCode = startRowLabel.charCodeAt(0);
 
    for (let r = 0; r < rowCount; r++) {
      const rowLabel = String.fromCharCode(startCode + r);
      const rowSeats: SeatUI[] = [];
 
      for (let s = 1; s <= seatsPerRow; s++) {
        const label = `${rowLabel}${s}`;
 
        // few booked seats for realistic UI
        const isBooked = (rowLabel === 'B' && (s === 6 || s === 7)) || (rowLabel === 'F' && s === 3);
 
        rowSeats.push({
          id: `${type}-${label}`,
          rowLabel,
          seatNumber: s,
          label,
          price,
          type,
          status: isBooked ? 'BOOKED' : 'AVAILABLE',
        });
      }
 
      rows.push(rowSeats);
    }
 
    return rows;
  }
}
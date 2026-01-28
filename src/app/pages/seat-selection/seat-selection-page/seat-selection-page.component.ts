import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
 
import { ScreenIndicatorComponent } from '../components/screen-indicator/screen-indicator.component';
import { SeatLegendComponent } from '../components/seat-legend/seat-legend.component';
import { SeatGridComponent, SeatSection } from '../components/seat-grid/seat-grid.component';
import { SeatUI } from '../components/seat/seat.component';
import { SeatSummaryComponent } from '../components/seat-summary/seat-summary.component';
 
@Component({
  selector: 'app-seat-selection-page',
  standalone: true,
  imports: [
    CommonModule,
    ScreenIndicatorComponent,
    SeatLegendComponent,
    SeatGridComponent,
    SeatSummaryComponent,
  ],
  templateUrl: './seat-selection-page.component.html',
  styleUrls: ['./seat-selection-page.component.css'],
})
export class SeatSelectionPageComponent {
  // seat grid data (optional: if not passed, seat-grid creates dummy)
  sections: SeatSection[] = [];
 
  // selected
  selectedSeats: SeatUI[] = [];
  totalAmount: number = 0;
 
  constructor(private router: Router) {}
 
  // ✅ This function will be called from seat-grid
  onSelectedSeatsChange(seats: SeatUI[]): void {
    this.selectedSeats = seats;
 
    this.totalAmount = this.selectedSeats.reduce((sum, s) => sum + (s.price || 0), 0);
  }
 
  // ✅ Proceed to payment
  onProceed(): void {
    if (!this.selectedSeats || this.selectedSeats.length === 0) return;
 
    // store for payment page
    sessionStorage.setItem('selectedSeats', JSON.stringify(this.selectedSeats));
    sessionStorage.setItem('totalAmount', String(this.totalAmount));
 
    this.router.navigate(['/payment']);
  }
}
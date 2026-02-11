import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SeatInventoryService } from '../../../services/seat-inventory.service';
 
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
    SeatSummaryComponent
  ],
  templateUrl: './seat-selection-page.component.html',
  styleUrls: ['./seat-selection-page.component.css']
})
export class SeatSelectionPageComponent implements OnInit {
 
  showId!: string;
 
  sections: SeatSection[] = [];
  selectedSeats: SeatUI[] = [];
  totalAmount = 0;
 
  loading = true;
  locking = false;
 
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private seatService: SeatInventoryService
  ) {}
 
  ngOnInit(): void {
 
    // ✅ Get showId from route
    this.showId = this.route.snapshot.paramMap.get('showId') || '';
 
    if (!this.showId) {
      this.router.navigate(['/']);
      return;
    }
 
    this.loadSeatsFromBackend();
  }
 
  private loadSeatsFromBackend(): void {
 
    this.loading = true;
 
    this.seatService.getSeatsByShow(this.showId).subscribe({
      next: (response: any) => {
 
        const apiData = response?.seats;
 
        this.sections = this.mapApiResponseToSections(apiData);
 
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load seats', err);
        this.loading = false;
      }
    });
  }
 
  onSelectedSeatsChange(seats: SeatUI[]): void {
    this.selectedSeats = seats;
 
    this.totalAmount = this.selectedSeats.reduce(
      (sum, s) => sum + (s.price || 0),
      0
    );
  }
 
  // ✅ LOCK SEATS on Proceed
  onProceed(): void {
 
    if (!this.selectedSeats || this.selectedSeats.length === 0) return;
 
    this.locking = true;
 
    const payload = {
      showId: this.showId,
      seatNumber: this.selectedSeats.map(s => s.seatId)
    };
 
    this.seatService.lockSeats(payload).subscribe({
      next: () => {
 
        // store for payment page
        sessionStorage.setItem('selectedSeats', JSON.stringify(this.selectedSeats));
        sessionStorage.setItem('totalAmount', String(this.totalAmount));
        sessionStorage.setItem('showId', this.showId);
 
        this.router.navigate(['/payment']);
      },
      error: (err) => {
        alert('Seat locking failed. Try again.');
        console.error(err);
        this.locking = false;
      }
    });
  }
 
  // 🔁 Map backend seat structure → UI structure
  private mapApiResponseToSections(apiData: any): SeatSection[] {
 
    if (!apiData) return [];
 
    return Object.keys(apiData).map((sectionType: any) => ({
      type: sectionType,
      title: sectionType,
      price: apiData[sectionType]?.[0]?.[0]?.price || 0,
      rows: apiData[sectionType]
    }));
  }
}
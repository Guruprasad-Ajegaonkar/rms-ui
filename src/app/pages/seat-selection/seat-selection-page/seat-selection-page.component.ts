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
    this.showId = this.route.snapshot.paramMap.get('showId') || '';
 
    if (!this.showId) {
      this.router.navigate(['/']);
      return;
    }
 
    this.loadSeatsFromBackend();
  }
 
  // ================= LOAD SEATS =================
  private loadSeatsFromBackend(): void {
    this.loading = true;
 
    this.seatService.getSeatsByShow(this.showId).subscribe({
      next: (response: any) => {
 
        // Handle flat API response
        const flatSeats: any[] = Array.isArray(response)
          ? response
          : response?.data || response?.seats || [];
 
        this.sections = this.convertFlatToSections(flatSeats);
 
        this.loading = false;
      },
      error: (err) => {
        console.error('Seat load failed', err);
        this.loading = false;
      }
    });
  }
 
  // ================= CONVERT FLAT → SECTION/ROWS =================
  // private convertFlatToSections(seats: any[]): SeatSection[] {
  //   if (!seats || seats.length === 0) return [];
 
  //   const rowMap: { [key: string]: SeatUI[] } = {};
 
  //   seats.forEach(seat => {
  //     const row = seat.row || 'A';
 
  //     if (!rowMap[row]) rowMap[row] = [];
 
  //     rowMap[row].push({
  //       seatId: seat.seatId,
  //       row: seat.row,
  //       number: seat.number,
  //       price: seat.price || 0,
  //       status: seat.status,
  //       type: 'SILVER'
  //     } as SeatUI);
  //   });
 
  //   // Convert → 2D rows array
  //   const rows2D: SeatUI[][] = Object.keys(rowMap)
  //     .sort()
  //     .map(rowKey =>
  //       rowMap[rowKey].sort((a, b) => a.number - b.number)
  //     );
 
  //   return [
  //     {
  //       type: 'SILVER',
  //       title: 'SILVER',
  //       price: seats[0]?.price || 0,
  //       rows: rows2D
  //     }
  //   ];
  // }



  private convertFlatToSections(seats: any[]): SeatSection[] {
 
  if (!seats || seats.length === 0) return [];
 
  const typeMap: { [key: string]: any[] } = {};
 
  // Step 1: Group seats by type
  seats.forEach(seat => {
 
    const type = (seat.type || 'SILVER').toUpperCase();
 
    if (!typeMap[type]) {
      typeMap[type] = [];
    }
 
    typeMap[type].push(seat);
  });
 
  const sections: SeatSection[] = [];
 
  // Step 2: For each type create section
  Object.keys(typeMap).forEach(type => {
 
    const rowMap: { [key: string]: SeatUI[] } = {};
 
    typeMap[type].forEach(seat => {
 
      const row = seat.row || 'A';
 
      if (!rowMap[row]) {
        rowMap[row] = [];
      }
 
      rowMap[row].push({
        seatId: seat.seatId,
        row: seat.row,
        number: seat.number,
        price: seat.price || 0,
        status: seat.status,
        type: type
      } as SeatUI);
 
    });
 
    // Convert rows to 2D array sorted properly
    const rows2D: SeatUI[][] = Object.keys(rowMap)
      .sort()
      .map(rowKey =>
        rowMap[rowKey].sort((a, b) => a.number - b.number)
      );
 
    sections.push({
      type: type as 'SILVER' | 'GOLD' | 'RECLINER',
      title: type,
      price: typeMap[type][0]?.price || 0,
      rows: rows2D
    });
 
  });
 
  return sections;
}
 
 
  // ================= SELECTED SEATS =================
  onSelectedSeatsChange(seats: SeatUI[]): void {
    this.selectedSeats = seats;
 
    this.totalAmount = this.selectedSeats.reduce(
      (sum, s) => sum + (s.price || 0),
      0
    );
  }
 
  // ================= LOCK SEATS =================
  onProceed(): void {
    if (!this.selectedSeats || this.selectedSeats.length === 0) return;
 
    this.locking = true;
 
    const payload = {
      showId: this.showId,
      seatNumber: this.selectedSeats.map(s => s.seatId)
    };
 
    this.seatService.lockSeats(payload).subscribe({
      next: () => {
 
        sessionStorage.setItem('selectedSeats', JSON.stringify(this.selectedSeats));
        sessionStorage.setItem('totalAmount', String(this.totalAmount));
        sessionStorage.setItem('showId', this.showId);
 
        this.router.navigate(['/payment']);
      },
      error: (err) => {
        console.error(err);
        alert('Seat locking failed. Try again.');
        this.locking = false;
      }
    });
  }
}
 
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
 
  //  LOAD SEATS 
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

//  CONVERT FLAT → SECTION/ROWS 
private convertFlatToSections(seats: any[]): SeatSection[] {
  if (!seats || seats.length === 0) return [];

  const typeMap: { [type: string]: any[] } = {};

  seats.forEach(seat => {

    //  FINAL TYPE LOGIC — row based
    const rowLetter = (seat.row || seat.seatId?.charAt(0) || 'A').toUpperCase();

    let type: 'RECLINER' | 'GOLD' | 'SILVER';

    if (rowLetter >= 'A' && rowLetter <= 'B') {
      type = 'RECLINER';
    } else if (rowLetter >= 'C' && rowLetter <= 'F') {
      type = 'GOLD';
    } else {
      type = 'SILVER';
    }

    if (!typeMap[type]) {
      typeMap[type] = [];
    }

    // attach corrected type back
    seat.type = type;

    typeMap[type].push(seat);
  });

  const sections: SeatSection[] = [];

  Object.keys(typeMap)
    .sort((a, b) => {
      const order = { RECLINER: 1, GOLD: 2, SILVER: 3 };
      return (order[a as keyof typeof order] || 99) -
             (order[b as keyof typeof order] || 99);
    })
    .forEach(type => {

      const seatsOfType = typeMap[type];
      const rowMap: { [row: string]: SeatUI[] } = {};

      seatsOfType.forEach(seat => {
        const row = seat.row || 'A';

        if (!rowMap[row]) rowMap[row] = [];

        rowMap[row].push({
          seatId: seat.seatId,
          row: seat.row,
          number: seat.number,
          price: seat.price || 0,
          status: seat.status,
          type: type
        } as SeatUI);
      });

      const rows2D: SeatUI[][] = Object.keys(rowMap)
        .sort()
        .map(rowKey =>
          rowMap[rowKey].sort((a, b) => a.number - b.number)
        );

      sections.push({
        type: type as 'RECLINER' | 'GOLD' | 'SILVER',
        title: type,
        price: seatsOfType[0]?.price || 0,
        rows: rows2D
      });
    });

  return sections;
}


 
  //  SELECTED SEATS 
  onSelectedSeatsChange(seats: SeatUI[]): void {
    this.selectedSeats = seats;
 
    this.totalAmount = this.selectedSeats.reduce(
      (sum, s) => sum + (s.price || 0),
      0
    );
  }
 
  //  LOCK SEATS 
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
 
        // ADD THIS BLOCK
      const showInfo = {
      movieName: this.route.snapshot.queryParamMap.get('movieName') || 'Movie',
      theatre: this.route.snapshot.queryParamMap.get('theatre') || 'Theatre',
      showTime: this.route.snapshot.queryParamMap.get('showTime') || 'Show Time'
    };

sessionStorage.setItem('showInfo', JSON.stringify(showInfo));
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
 
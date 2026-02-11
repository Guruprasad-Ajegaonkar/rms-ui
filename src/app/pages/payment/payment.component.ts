import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SeatInventoryService } from '../../services/seat-inventory.service';
 
@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit, OnDestroy {
 
  selectedSeats: any[] = [];
  totalAmount = 0;
  showId!: string;
 
  timeLeftSec = 5 * 60; // 5 min
  private timerRef: any;
  loading = false;
 
  constructor(
    private router: Router,
    private seatService: SeatInventoryService
  ) {}
 
  ngOnInit(): void {
 
    this.selectedSeats = JSON.parse(
      sessionStorage.getItem('selectedSeats') || '[]'
    );
 
    this.totalAmount = Number(
      sessionStorage.getItem('totalAmount') || 0
    );
 
    this.showId = sessionStorage.getItem('showId') || '';
 
    // Safety check
    if (!this.selectedSeats.length || !this.showId) {
      this.router.navigate(['/']);
      return;
    }
 
    this.startTimer();
  }
 
  ngOnDestroy(): void {
    if (this.timerRef) {
      clearInterval(this.timerRef);
    }
  }
 
  // =========================
  // TIMER
  // =========================
  startTimer(): void {
 
    this.timerRef = setInterval(() => {
 
      this.timeLeftSec--;
 
      if (this.timeLeftSec <= 0) {
        clearInterval(this.timerRef);
        this.onTimerExpired();
      }
 
    }, 1000);
  }
 
  get formattedTime(): string {
 
    const minutes = Math.floor(this.timeLeftSec / 60);
    const seconds = this.timeLeftSec % 60;
 
    return `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
  }
 
  // =========================
  // TIMER EXPIRE → RELEASE
  // =========================
  onTimerExpired(): void {
 
    const payload = {
      showId: this.showId,
      seatNumber: this.selectedSeats.map(s => s.seatId)
    };
 
    this.seatService.releaseSeats(payload).subscribe({
      next: () => {
        alert('Time expired. Seats released.');
        sessionStorage.clear();
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error(err);
        sessionStorage.clear();
        this.router.navigate(['/']);
      }
    });
  }
 
  // =========================
  // PAYMENT SUCCESS → CONFIRM
  // =========================
  onPayNow(): void {
 
    this.loading = true;
 
    const payload = {
      showId: this.showId,
      seatNumber: this.selectedSeats.map(s => s.seatId)
    };
 
    this.seatService.confirmSeats(payload).subscribe({
      next: () => {
 
        clearInterval(this.timerRef);
 
        alert(`Payment Successful!
Seats: ${this.seatLabels}
Total: ₹${this.totalAmount}`);
  // rest call

        sessionStorage.clear();
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        alert('Payment failed. Try again.');
        console.error(err);
        this.loading = false;
      }
    });
  }
 
  get seatLabels(): string {
    return this.selectedSeats.map(s => s.seatId).join(', ');
  }
}
// import { CommonModule } from '@angular/common';
// import { Component, OnDestroy, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
 
// @Component({
//   selector: 'app-payment',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './payment.component.html',
//   styleUrls: ['./payment.component.css'],
// })
// export class PaymentComponent implements OnInit, OnDestroy {
//   selectedSeats: any[] = [];
//   totalAmount: number = 0;
 
//   // Timer: 5 minutes
//   private intervalId: any;
//   timeLeftSec: number = 5 * 60;
 
//   showInfo = {
//     movieName: 'Movie Name',
//     theatre: 'Theatre Name',
//     showTime: 'Today • 09:30 PM',
//   };
 
//   constructor(private router: Router) {}
 
//   ngOnInit(): void {
//     // ✅ Load data from sessionStorage
//     const seatsRaw = sessionStorage.getItem('selectedSeats');
//     const totalRaw = sessionStorage.getItem('totalAmount');
 
//     this.selectedSeats = seatsRaw ? JSON.parse(seatsRaw) : [];
//     this.totalAmount = totalRaw ? Number(totalRaw) : 0;
 
//     // ✅ If user directly opens payment, go back
//     if (!this.selectedSeats || this.selectedSeats.length === 0) {
//       this.router.navigate(['/seats/1']); // (later dynamic showId)
//       return;
//     }
 
//     // ✅ Start timer
//     this.startTimer();
//   }
 
//   ngOnDestroy(): void {
//     if (this.intervalId) clearInterval(this.intervalId);
//   }
 
//   startTimer(): void {
//     this.intervalId = setInterval(() => {
//       this.timeLeftSec--;
 
//       if (this.timeLeftSec <= 0) {
//         clearInterval(this.intervalId);
//         this.onTimerExpired();
//       }
//     }, 1000);
//   }
 
//   get timeText(): string {
//     const m = Math.floor(this.timeLeftSec / 60);
//     const s = this.timeLeftSec % 60;
//     return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
//   }
 
//   get seatLabels(): string {
//     return this.selectedSeats.map(s => s.label).join(', ');
//   }
 
//   onTimerExpired(): void {
//     alert('⏳ Timer expired! Seats released.');
 
//     sessionStorage.removeItem('selectedSeats');
//     sessionStorage.removeItem('totalAmount');
 
//     this.router.navigate(['/seats/1']);
//   }
 
//   onBack(): void {
//     this.router.navigate(['/seats/1']);
//   }
 
//   onPayNow(): void {
//     // dummy payment success
//     // alert(`✅ Payment Successful!\nSeats: ${this.seatLabels}\nTotal: ₹${this.totalAmount}`);

//      this.router.navigate(['/payment-mode']);
 
//     sessionStorage.removeItem('selectedSeats');
//     sessionStorage.removeItem('totalAmount');
 
//     // this.router.navigate(['/dashboard']);
//   }
// }
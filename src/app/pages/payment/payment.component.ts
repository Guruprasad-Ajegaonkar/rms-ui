import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
 
@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css'],
})
export class PaymentComponent implements OnInit, OnDestroy {
  selectedSeats: any[] = [];
  totalAmount: number = 0;
 
  // Timer: 5 minutes
  private intervalId: any;
  timeLeftSec: number = 5 * 60;
 
  showInfo = {
    movieName: 'Movie Name',
    theatre: 'Theatre Name',
    showTime: 'Today • 09:30 PM',
  };
 
  constructor(private router: Router) {}
 
  ngOnInit(): void {
    // ✅ Load data from sessionStorage
    const seatsRaw = sessionStorage.getItem('selectedSeats');
    const totalRaw = sessionStorage.getItem('totalAmount');
 
    this.selectedSeats = seatsRaw ? JSON.parse(seatsRaw) : [];
    this.totalAmount = totalRaw ? Number(totalRaw) : 0;
 
    // ✅ If user directly opens payment, go back
    if (!this.selectedSeats || this.selectedSeats.length === 0) {
      this.router.navigate(['/seats/1']); // (later dynamic showId)
      return;
    }
 
    // ✅ Start timer
    this.startTimer();
  }
 
  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }
 
  startTimer(): void {
    this.intervalId = setInterval(() => {
      this.timeLeftSec--;
 
      if (this.timeLeftSec <= 0) {
        clearInterval(this.intervalId);
        this.onTimerExpired();
      }
    }, 1000);
  }
 
  get timeText(): string {
    const m = Math.floor(this.timeLeftSec / 60);
    const s = this.timeLeftSec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }
 
  get seatLabels(): string {
    return this.selectedSeats.map(s => s.label).join(', ');
  }
 
  onTimerExpired(): void {
    alert('⏳ Timer expired! Seats released.');
 
    sessionStorage.removeItem('selectedSeats');
    sessionStorage.removeItem('totalAmount');
 
    this.router.navigate(['/seats/1']);
  }
 
  onBack(): void {
    this.router.navigate(['/seats/1']);
  }
 
  onPayNow(): void {
    // dummy payment success
    // alert(`✅ Payment Successful!\nSeats: ${this.seatLabels}\nTotal: ₹${this.totalAmount}`);

     this.router.navigate(['/payment-mode']);
 
    sessionStorage.removeItem('selectedSeats');
    sessionStorage.removeItem('totalAmount');
 
    // this.router.navigate(['/dashboard']);
  }
}
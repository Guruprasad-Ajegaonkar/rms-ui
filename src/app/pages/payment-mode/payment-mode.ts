import {
  CommonModule,
  isPlatformBrowser
} from '@angular/common';

import {
  Component,
  Inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment-mode',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment-mode.html',
  styleUrls: ['./payment-mode.css']
})
export class PaymentModeComponent
  implements OnInit, OnDestroy {

  selectedSeats: any[] = [];
  totalAmount = 0;

  timeLeftSec = 2 * 60;
  intervalId: any;

  // Payment form
  upiId = '';
  cardNumber = '';
  selectedMode: 'UPI' | 'CARD' = 'UPI';

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID)
    private platformId: Object
  ) {}

  ngOnInit(): void {

    if (!isPlatformBrowser(this.platformId))
      return;

    const seatsRaw =
      sessionStorage.getItem('selectedSeats');

    const totalRaw =
      sessionStorage.getItem('totalAmount');

    this.selectedSeats =
      seatsRaw ? JSON.parse(seatsRaw) : [];

    this.totalAmount =
      totalRaw ? Number(totalRaw) : 0;

    //  DUMMY DATA IF EMPTY
    if (!this.selectedSeats.length) {

      console.warn(
        "No API data → Using dummy"
      );

      this.selectedSeats = [
        { label: 'A1' },
        { label: 'A2' },
        { label: 'A3' }
      ];

      this.totalAmount = 750;
    }

    this.startTimer();
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }


  startTimer() {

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

    return `${m}:${s
      .toString()
      .padStart(2, '0')}`;
  }

  // ⏳ Expire
  onTimerExpired() {

    alert('⏳ Payment time expired');

    this.router.navigate(['/payment']);
  }

  // 💳 Pay click
 
// pay() {
//   clearInterval(this.intervalId);

//   // ✅ SET BOOKING ID for WebSocket filtering 
//   const bookingId = 'RMS-' + Date.now();
//   sessionStorage.setItem('bookingId', bookingId);
  
//   console.log(`✅ Payment Success | Booking ID: ${bookingId}`);
  
//   // ✅ Keep bookingId, remove other session data
//   sessionStorage.removeItem('selectedSeats');
//   sessionStorage.removeItem('totalAmount');
  
//   alert(
//     `✅ Payment Initiated!\n` +
//     `Booking ID: ${bookingId}\n` +
//     `Mode: ${this.selectedMode}\n` +
//     `Seats: ${this.selectedSeats.map(s => s.label).join(', ')}\n` +
//     `Amount: ₹${this.totalAmount}\n\n` +
//     `⏳ Waiting for backend confirmation...`
//   );

//   this.router.navigate(['/success']);
// }

async pay() {
  clearInterval(this.intervalId);

  // ✅ Generate and store bookingId BEFORE calling API
  const bookingId = 'BK-' + Date.now();
  sessionStorage.setItem('bookingId', bookingId);

  try {
    // ✅ Port 9091, matches your PaymentController exactly
    const response = await fetch(
      'http://localhost:9091/api/v1/payments/processPayment',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingId: bookingId,
          amount: this.totalAmount,      // < 1000 = SUCCESS, >= 1000 = FAILURE
          paymentMode: this.selectedMode
        })
      }
    );

    const paymentData = await response.json();
    console.log('💳 Payment Response:', paymentData);

    // ✅ Navigate regardless — WebSocket will show real status on next page
    this.router.navigate(['/payment-success']);

  } catch (error) {
    console.error('❌ Payment error:', error);
    alert('❌ Cannot reach backend. Is Spring Boot running on port 9091?');
  }
}
}

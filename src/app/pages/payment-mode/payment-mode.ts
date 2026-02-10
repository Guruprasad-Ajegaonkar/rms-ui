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
  pay() {

    clearInterval(this.intervalId);

    alert(
      `✅ Payment Success
Mode: ${this.selectedMode}
Seats: ${this.selectedSeats
        .map(s => s.label)
        .join(', ')}
Amount: ₹${this.totalAmount}`
    );

    sessionStorage.clear();

    this.router.navigate(['/success']);
  }
}

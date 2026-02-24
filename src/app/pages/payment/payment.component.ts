import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SeatInventoryService } from '../../services/seat-inventory.service';
import { TheaterService } from '../../services/theater';
import { MovieService } from '../../services/movie.service';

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

  // show details
  movieName = '';
  theaterName = '';
  showTime = '';

  timeLeftSec = 5 * 60;
  private timerRef: any;
  loading = false;
  pageLoading = true;

  constructor(
    private router: Router,
    private seatService: SeatInventoryService,
    private theaterService: TheaterService,
    private movieService: MovieService
  ) {}

  ngOnInit(): void {

    // ================= SESSION DATA =================
    this.selectedSeats = JSON.parse(
      sessionStorage.getItem('selectedSeats') || '[]'
    );

    this.totalAmount = Number(
      sessionStorage.getItem('totalAmount') || 0
    );

    this.showId = sessionStorage.getItem('showId') || '';

    if (!this.selectedSeats.length || !this.showId) {
      this.router.navigate(['/']);
      return;
    }

    // LOAD SHOW DETAILS
    this.loadShowDetails();
    this.startTimer();
  }

  // ================= LOAD SHOW DETAILS =================
  private loadShowDetails(): void {

    this.theaterService.getShowById(this.showId).subscribe({
      next: (show: any) => {

        console.log('SHOW RESPONSE ', show);

        this.showTime =
          show?.showTime ||
          show?.startTime ||
          show?.show_time ||
          '';

        const movieId = show?.movieId || show?.movie_id;
        const theaterId = show?.theaterId || show?.theatreId;

        console.log('MOVIE ID ', movieId);
        console.log('THEATER ID ', theaterId);

        // ================= MOVIE NAME =================
        if (movieId) {
          this.movieService.getMovieById(movieId).subscribe({
            next: (movie: any) => {

              console.log('MOVIE RESPONSE ', movie);

              //  CRITICAL FIX — unwrap backend response
              const movieData = movie?.data ?? movie;

              this.movieName =
                movieData?.movieName ||
                movieData?.title ||
                movieData?.name ||
                'Movie';
            },
            error: () => {
              this.movieName = 'Movie';
            }
          });
        }

        // ================= THEATER NAME =================
        if (theaterId) {
          this.theaterService.getTheaterById(theaterId).subscribe({
            next: (theater: any) => {

              const theaterData = theater?.data ?? theater;

              this.theaterName =
                theaterData?.name ||
                theaterData?.theaterName ||
                theaterData?.theatreName ||
                'Theatre';

              this.pageLoading = false;
            },
            error: () => {
              this.theaterName = 'Theatre';
              this.pageLoading = false;
            }
          });
        } else {
          this.pageLoading = false;
        }
      },
      error: (err) => {
        console.error('Show load failed', err);
        this.pageLoading = false;
      }
    });
  }

  ngOnDestroy(): void {
    if (this.timerRef) {
      clearInterval(this.timerRef);
    }
  }

  // ================= TIMER =================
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

  // ================= TIMER EXPIRE =================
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
      error: () => {
        sessionStorage.clear();
        this.router.navigate(['/']);
      }
    });
  }

  // ================= PAYMENT =================
  onPayNow(): void {

    this.loading = true;

    const payload = {
      showId: this.showId,
      seatNumber: this.selectedSeats.map(s => s.seatId),
      idempotencyKey: crypto.randomUUID()
    };

    this.seatService.confirmSeats(payload).subscribe({
      next: () => {

        clearInterval(this.timerRef);

        alert(`Payment Successful!
Seats: ${this.seatLabels}
Total: ₹${this.totalAmount}`);

        sessionStorage.clear();
        this.router.navigate(['/payment-mode']);
      },
      error: (err) => {
        alert('Payment failed. Try again.');
        console.error(err);
        this.loading = false;
      }
    });
  }

  // ================= SEAT LABELS =================
  get seatLabels(): string {
    return this.selectedSeats.map(s => s.seatId).join(', ');
  }
}

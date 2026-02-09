import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TheaterService } from '../../../services/theater';
import { HttpClientModule } from '@angular/common/http';
import { BookingService } from '../../../services/booking.service';

@Component({
  selector: 'app-buy-tickets',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './buy-tickets.html',
  styleUrls: ['./buy-tickets.css']
})
export class BuyTicketsComponent implements OnInit {

  movie: any = null;

  shows: any[] = [];

  theaters: any[] = [];

  city = '';
  movieId = '';

  pageLoading = true;

  showLoading = false;

  errorMessage = '';

  availableDates: Date[] = [];
  selectedDate!: Date;

  constructor(
    private theaterService: TheaterService,
    private router: Router,
    private route: ActivatedRoute,
    private bookingService:BookingService
  ) {}


  ngOnInit(): void {

    this.city = this.route.snapshot.paramMap.get('city') ?? '';
    this.movieId = this.route.snapshot.paramMap.get('movieId') ?? '';

    if (!this.city || !this.movieId) {
      this.handleError('Invalid booking URL');
      return;
    }

    this.initDates();

    this.loadMovie();
    this.loadShows(true); // First load
  }

  private initDates(): void {

    const today = new Date();

    this.availableDates = [];

    for (let i = 0; i < 3; i++) {

      const d = new Date(today);
      d.setDate(today.getDate() + i);

      this.availableDates.push(d);
    }

    this.selectedDate = this.availableDates[0];
  }


  private loadMovie(): void {

    this.theaterService.getMovieById(this.movieId).subscribe({

      next: (res: any) => {

        this.movie = res?.data ?? res ?? null;

        if (!this.movie) {
          this.handleError('Movie not found');
        }
      },

      error: () => {
        this.handleError('Failed to load movie');
      }
    });
  }


  loadShows(firstLoad = false): void {

    if (firstLoad) {
      this.pageLoading = true;
    } else {
      this.showLoading = true;
    }

    const dateStr = this.formatDate(this.selectedDate);

    this.theaterService
      .getShows(this.movieId, this.city, dateStr)
      .subscribe({

        next: (data: any[]) => {

          this.shows = data ?? [];

          this.groupByTheater();

          this.pageLoading = false;
          this.showLoading = false;
        },

        error: () => {
          this.handleError('Failed to load shows');
        }
      });
  }

  onDateSelect(date: Date): void {

    if (this.selectedDate === date) return;

    this.selectedDate = date;

    this.loadShows();
  }


  private groupByTheater(): void {

    const map = new Map<string, any>();

    for (const show of this.shows) {

      if (!map.has(show.theaterId)) {

        map.set(show.theaterId, {

          theaterId: show.theaterId,
          theaterName: show.theaterName,
          theaterCity: show.theaterCity,
          theaterAddress: show.theaterAddress,

          showDate: show.showDate,

          timings: []
        });
      }

      map.get(show.theaterId).timings.push({

        showId: show.showId,

        time: show.startTime,

        status: show.status
      });
    }

    this.theaters = Array.from(map.values());
  }


  private formatDate(date: Date): string {

    return date.toISOString().split('T')[0];
  }

  goBack(): void {

    this.router.navigate(['/layout/movies']);
  }

  private handleError(message: string): void {

    this.errorMessage = message;

    this.pageLoading = false;
    this.showLoading = false;

    this.movie = null;
    this.theaters = [];
  }

 bookShow(showId: string): void {

  console.log("Show clicked:", showId);


  const payload = {
    showId: showId,
    userId: 'USER123', // login user id
    movieId: this.movieId
  };


  this.bookingService.createSession(payload)
    .subscribe({

      next: (res: any) => {

        console.log("Session created:", res);

        const bookingId = res.bookingId;

        //  Navigate with bookingId
        this.router.navigate(
          ['/seats', showId],
          {
            queryParams: {
              bookingId: bookingId
            }
          }
        );
      },

      error: (err) => {
        console.error("Session failed:", err);
        alert("Unable to start booking session");
      }

    });
}

  getDayLabel(date: Date): string {

    const today = new Date();
    const tomorrow = new Date();

    tomorrow.setDate(today.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    }

    if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    }

    return date.toLocaleDateString('en-US', { weekday: 'short' });
  }

  formatTime(time: string): string {

    if (!time) return '';

    const [hour, minute] = time.split(':').map(Number);

    const period = hour >= 12 ? 'PM' : 'AM';

    const h = hour % 12 || 12;

    return `${h.toString().padStart(2, '0')}:${minute
      .toString()
      .padStart(2, '0')} ${period}`;
  }

}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TheaterService } from '../../../services/theater';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-buy-tickets',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './buy-tickets.html',
  styleUrls: ['./buy-tickets.css']
})
export class BuyTicketsComponent implements OnInit {

  // Always initialized (no undefined)
  movie: any = null;
  theaters: any[] = [];

  city: string = '';
  movieId: string = '';

  loading: boolean = true;
  errorMessage: string = '';

  constructor(
    private theaterService: TheaterService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    // Get route params safely
    this.city = this.route.snapshot.paramMap.get('city') ?? '';
    this.movieId = this.route.snapshot.paramMap.get('movieId') ?? '';

    if (!this.city || !this.movieId) {
      this.handleError('Invalid booking URL');
      return;
    }

    // Load data
    this.loadMovie();
    this.loadTheaters();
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
        this.handleError('Failed to load movie details');
      }
    });
  }

  private loadTheaters(): void {
    this.loading = true;

    this.theaterService
      .getTheatersByCityandMovie(this.city, this.movieId)
      .subscribe({
        next: (data: any[]) => {
          this.theaters = data ?? [];
          this.loading = false;
        },
        error: () => {
          this.handleError('Failed to load theaters');
        }
      });
  }

  goBack() {
    this.router.navigate(['/layout/movies']);
  }

  private handleError(message: string): void {
    this.errorMessage = message;
    this.loading = false;
    this.movie = null;
    this.theaters = [];
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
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

  movie: any;
  theaters: any[] = [];
  city!: string;
  date!: string;
  movieId!: string
  loading = true;
  errorMessage = '';
  selectedCity = 'Pune';

  constructor(
    private theaterService: TheaterService,
     private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.city = this.route.snapshot.paramMap.get('city')!;
    this.date = this.route.snapshot.paramMap.get('date')!;
    // this.movieId = this.route.snapshot.paramMap.get('movieId')!;
    this.movieId = '695e1f843059e21f0bdbebba';

    // this.selectedCity = this.city;
    
    // TODO: fetch movie details from API if needed
    this.movie = {
      name: 'Krantijyoti Vidyalay Marathi Madhyam',
      poster: 'https://c.saavncdn.com/475/Shala-Marathi-From-Krantijyoti-Vidyalay-Marathi-Madhyam-Marathi-2025-20251201181309-500x500.jpg',
      language: 'Marathi',
      genre: 'Drama',
      duration: '2h 30m',
      description: 'This is a sample movie description.'
    };

    // this.getMovieDetails();
    this.loadTheaters();
  }

  getMovieDetails() {
    this.theaterService.getMovieById(this.movieId).subscribe({
      next: (data) => {
        console.log('Movie API Response:', data); // 👈 CHECK HERE
        this.movie = data;
      },
      error: (err) => {
        console.error('Movie API Error:', err);
      }
    });
  }


  loadTheaters() {
    this.loading = true;
    this.theaterService.getTheatersByCityandMovie(this.selectedCity, this.movieId).subscribe({
      next: (data: any[]) => {
        this.theaters = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load theaters';
        this.loading = false;
      }
    });
  }
  bookTickets(theaterId: string) {
    console.log('Booking tickets for theater ID:', theaterId);
  }

}

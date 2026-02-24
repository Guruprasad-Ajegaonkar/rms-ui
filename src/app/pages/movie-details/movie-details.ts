import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie.service';

interface Movie {
  movieId: string;
  title: string;
  description: string;
  durationInMinutes: number;
  language: string;
  releaseDate: string;
  posterUrl: string;
}


@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-details.html',
  styleUrls: ['./movie-details.css']
})
export class MovieDetails implements OnInit {
  movie: Movie | null = null;
  loading = true;
  private movieService = inject(MovieService);

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.movieService.getMovieById(id).subscribe({
      next: (response: any) => {
        this.movie = response.data;
        this.loading = false;
      },
      error: (err: any) => {
        console.error('API Error', err);
        this.loading = false;
        this.router.navigate(['/layout/dashboard']);
      }
    });
  }

  // bookTickets() {
  //   if (this.movie) {
  //     this.router.navigate(['/layout/book', this.movie.movieId]);
  //   }
  // }

 bookTickets() {
  if (!this.movie) return;

    // const city = localStorage.getItem('selectedCity') || 'Mumbai';
    const city = 'Pune';

    console.log("pratik city is: ", city);
    const slug = this.movie.title
      .toLowerCase()
      .replace(/\s+/g, '-'); // avatar way of water → avatar-way-of-water

    this.router.navigate([
      '/layout',
      'movies',
      city,
      slug,
      'buytickets',
      this.movie.movieId
    ]);
  }


  goBack() {
    this.router.navigate(['/layout/movies']);
  }
}
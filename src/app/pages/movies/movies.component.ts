import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './movies.html',
  styleUrls: ['./movies.css']
})
export class MoviesComponent implements OnInit {
  currentYear = new Date().getFullYear();
  private movieService = inject(MovieService);
  private router = inject(Router);

  movies: any[] = [];
  loading = true;

  ngOnInit() {
      this.movieService.getAllMovies().subscribe({
    next: (response: any) => {
      console.log('API RESPONSE', response);


      this.movies = response.data;

      this.loading = false;
    },
      error: (err) => {
        console.error('API Error', err);
        this.loading = false;
      }
    });
  }

  selectMovie(movie: any) {
    console.log('clicked movie:',movie)
    this.router.navigate(['/layout/movie-details', movie.movieId]);
  }
}

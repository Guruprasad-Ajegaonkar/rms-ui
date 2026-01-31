import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';  
import { ActivatedRoute, Router } from '@angular/router';
import { MovieTheaterService } from '../../../services/movie-theater';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './movie-details.html',
  styleUrls: ['./movie-details.css']
})
export class MovieDetailsComponent implements OnInit {

  city!: string;
  movieId!: string;
  movie: any;
  theaters: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: MovieTheaterService
  ) {}

  ngOnInit() {
    this.city = this.route.snapshot.paramMap.get('city')!;
    this.movieId = this.route.snapshot.paramMap.get('movieId')!;
    this.movie = this.service.getMovie(this.movieId);
    // this.theaters = this.service.getTheaters(this.city);
  }

  bookTickets() {
    this.router.navigate([
      'movies',
      this.city,
      'krantijyoti-vidyalay-marathi-madhyam',
      'buytickets',
      this.movieId,
      '20260120'
    ]);
  }
}

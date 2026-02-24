import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { isPlatformBrowser } from '@angular/common';

interface Movie {
  id: number; title: string; genre: string[]; duration: string; rating: number; image: string; showtimes: string[];
}

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})
export class Booking implements OnInit {
  movie: Movie | null = null;
  selectedCity = ''; selectedDate = ''; selectedTime = '';
  cities = ['Pune', 'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad'];
  dates = ['2026-01-17', '2026-01-18', '2026-01-19'];
  times = ['10:00 AM', '1:00 PM', '4:00 PM', '7:00 PM', '10:00 PM'];

  constructor(private router: Router, private route: ActivatedRoute, @Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.route.params.subscribe(params => {
        const movieId = +params['id']!;
        this.movie = this.getMovieById(movieId);
      });
    }
  }

  getMovieById(id: number): Movie | null {
    const allMovies: Movie[] = [
      {id:1, title:'Avengers: Endgame', genre:['Action','Sci-Fi'], duration:'181 min', rating:8.4, 
       image:'assets/images/movies/avengers-endgame.jpg', showtimes:['10:00 AM','1:00 PM','4:00 PM']},
      {id:2, title:'Spider-Man: No Way Home', genre:['Action','Fantasy'], duration:'148 min', rating:8.2,
       image:'assets/images/movies/spider-man-nowayhome.jpg', showtimes:['11:30 AM','2:30 PM','5:30 PM']},
      {id:3, title:'Dune: Part Two', genre:['Sci-Fi','Drama'], duration:'166 min', rating:8.6,
       image:'assets/images/movies/dune-parttwo.jpg', showtimes:['12:00 PM','3:00 PM','6:00 PM']},
      {id:4, title:'Oppenheimer', genre:['Biography','Drama'], duration:'180 min', rating:8.3,
       image:'assets/images/movies/oppenheimer.jpg', showtimes:['9:30 AM','12:30 PM']},
      {id:5, title:'Barbie', genre:['Comedy','Fantasy'], duration:'114 min', rating:6.9,
       image:'assets/images/movies/barbie.jpg', showtimes:['10:30 AM','1:30 PM']},
      {id:6, title:'John Wick 4', genre:['Action','Thriller'], duration:'169 min', rating:7.7,
       image:'assets/images/movies/john-wick4.jpg', showtimes:['11:00 AM','2:00 PM']}
    ];
    return allMovies.find(m => m.id === id) || null;
  }

  continueToSeats() {
    if (this.selectedCity && this.selectedDate && this.selectedTime && this.movie && isPlatformBrowser(this.platformId)) {
      sessionStorage.setItem('bookingData', JSON.stringify({movie: this.movie, city: this.selectedCity, date: this.selectedDate, time: this.selectedTime}));
      this.router.navigate(['/seats']);
    }
  }

  backToDashboard() { this.router.navigate(['/dashboard']); }
}

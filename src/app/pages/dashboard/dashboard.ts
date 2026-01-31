import { Component, OnInit, Inject, PLATFORM_ID, OnDestroy, inject } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { isPlatformBrowser } from '@angular/common';
import { MovieService } from '../../services/movie.service';
 
interface Movie {
  id: number;
  title: string;
  genre: string[];
  duration: string;
  rating: number;
  image: string;
  showtimes: string[];
}
 
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit, OnDestroy {
  user: any = { name: 'Guruprasad' };
  movies: any[] = [];
  movies1: Movie[]=[];
  upcomingMovies: Movie[] = [];
  filteredMovies: Movie[] = [];
  featuredMovies: Movie[] = [];
  searchTerm = '';
  currentSlide = 0;
  slideInterval: any;

  
 
  currentYear = new Date().getFullYear();
 
  constructor(private router: Router, @Inject(PLATFORM_ID) private platformId: Object) {}
   private movieService = inject(MovieService);

  loading = true;

  ngOnInit() {
      if (isPlatformBrowser(this.platformId)) {
    const userData = localStorage.getItem('user');
    if (userData) {
      this.user = JSON.parse(userData);
    } else {
      this.router.navigate(['/login']);  // ✅ Protect dashboard
    }
  }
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
    this.loadMovies();
    this.startAutoSlide();
  }
  
 
//   ngOnInit() {
//   this.loadMovies();
//   this.startAutoSlide();
// }
 
  ngOnDestroy() {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }
 
    loadMovies() {
      this.movies1 = [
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
 
    this.upcomingMovies = [
      {id:11, title:'Avatar 3', genre:['Sci-Fi','Adventure'], duration:'180 min', rating:0,
       image:'assets/images/movies/avatar3.jpg', showtimes:[]},
      {id:12, title:'Mission Impossible 9', genre:['Action','Thriller'], duration:'155 min', rating:0,
       image:'assets/images/movies/mi9.jpg', showtimes:[]},
      {id:13, title:'Star Wars: New Saga', genre:['Sci-Fi','Fantasy'], duration:'165 min', rating:0,
       image:'assets/images/movies/starwars.jpg', showtimes:[]},
      {id:14, title:'Fast X 2', genre:['Action'], duration:'160 min', rating:0,
       image:'assets/images/movies/fastx2.jpg', showtimes:[]},
      {id:15, title:'Deadpool 4', genre:['Action','Comedy'], duration:'140 min', rating:0,
       image:'assets/images/movies/deadpool4.jpg', showtimes:[]}
    ];
 
    this.featuredMovies = this.movies1.slice(0, 5);
    this.filteredMovies = [...this.movies];
  }
 
  startAutoSlide() {
    if (isPlatformBrowser(this.platformId)) {
      this.slideInterval = setInterval(() => {
        this.currentSlide = (this.currentSlide + 1) % this.featuredMovies.length;
      }, 2000);
    }
  }
 
  onSearch() {
    if (!this.searchTerm.trim()) {
      this.filteredMovies = [...this.movies];
    } else {
      this.filteredMovies = this.movies.filter(movie =>
        movie.title.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }
 
  selectMovie(movie: any) {
  console.log('Clicked movie:', movie);

  const movieId = movie.movieId ?? movie.id;

  if (!movieId) {
    console.error('Movie ID missing!', movie);
    return;
  }

  this.router.navigate(['/layout/movie-details', movieId]);
}

 
  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.clear();
    }
    this.router.navigate(['/login']);
  }
 
  // 📍 CITY DATA
showCityPopup = false;
selectedCity = 'Mumbai';
citySearch = '';
 
cities: string[] = [
  'Mumbai', 'Delhi-NCR', 'Bengaluru', 'Hyderabad',
  'Chennai', 'Pune', 'Kolkata', 'Ahmedabad',
  'Chandigarh', 'Kochi'
];
 
toggleCityPopup() {
  this.showCityPopup = !this.showCityPopup;
}
 
selectCity(city: string) {
  this.selectedCity = city;
  this.showCityPopup = false;
}
 
filteredCities() {
  return this.cities.filter(city =>
    city.toLowerCase().includes(this.citySearch.toLowerCase())
  );
}
 navigateToHome() {
  this.router.navigate(['/dashboard-home']);  // ✅ Go to navbar page
}
}
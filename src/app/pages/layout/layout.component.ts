import { Component, OnInit, Output, EventEmitter, Inject, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { MovieService } from '../../services/movie.service';


@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterOutlet,RouterModule,RouterLink],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent  implements OnInit {
  @Output() searchTermChange = new EventEmitter<string>();

  user: any = {};
     private movieService = inject(MovieService);

  
  selectedCity = '';
  showCityPopup = false;
  citySearch = '';
  filteredMovies: Movie[] = [];
  movies: Movie[] = [];
  searchTerm: string = '';
allMovies: any[] = [];      // full list from API
searchResults: any[] = [];  // filtered movies
showSearchBox = false;



  constructor(
    private router: Router, 
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  // ngOnInit() {
  //   if (isPlatformBrowser(this.platformId)) {
  //     const userData = localStorage.getItem('user');
  //     if (userData) {
  //       this.user = JSON.parse(userData);
  //       const savedCity = localStorage.getItem('selectedCity') || 'Mumbai';
  //       this.selectedCity = savedCity;
  //     }
  //   }
  // }


  ngOnInit() {
  if (isPlatformBrowser(this.platformId)) {
    const userData = localStorage.getItem('user');
    if (userData) {
      this.user = JSON.parse(userData);
      const savedCity = localStorage.getItem('selectedCity') || 'Mumbai';
      this.selectedCity = savedCity;
    } else {
      this.router.navigate(['/login']);
      return;
    }
  }

 this.movieService.getAllMovies().subscribe({
  next: (response: any) => {
    console.log('API RESPONSE', response);

    this.allMovies = response.data;   // ✅ STORE DATA HERE
    this.searchResults = [];          // clear dropdown initially
  },
  error: (err) => {
    console.error('API Error', err);
  }
});
}
  navigate(page: string) {
  if (page === 'movies') {
    // ✅ Movies button → dashboard.html page
    this.router.navigate(['/dashboard']);
  } else {
    this.router.navigate([`/${page}`]);
  }
}
 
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

  // onSearch(event: any) {
  //   this.searchTerm = event.target.value;
  //   this.searchTermChange.emit(this.searchTerm);
  // }
onSearch() {
  const term = this.searchTerm.trim().toLowerCase();

  if (!term) {
    this.searchResults = [];
    return;
  }

  this.searchResults = this.allMovies.filter(movie =>
    movie.title.toLowerCase().includes(term) ||
    movie.language.toLowerCase().includes(term)
  );

  console.log('ALL MOVIES IN LAYOUT:', this.allMovies);
}
openMovie(movie: any) {
  this.router.navigate(['/layout/movie-details', movie.movieId]);
  this.searchResults = [];
  this.searchTerm = '';
}

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.clear();
    }
    this.router.navigate(['/dashboard']);
  }
}


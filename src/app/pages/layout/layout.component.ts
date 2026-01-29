import { Component, OnInit, Output, EventEmitter, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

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
  
  selectedCity = '';
  showCityPopup = false;
  citySearch = '';
  searchTerm = '';


  constructor(
    private router: Router, 
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const userData = localStorage.getItem('user');
      if (userData) {
        this.user = JSON.parse(userData);
        const savedCity = localStorage.getItem('selectedCity') || 'Mumbai';
        this.selectedCity = savedCity;
      }
    }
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

  onSearch(event: any) {
    this.searchTerm = event.target.value;
    this.searchTermChange.emit(this.searchTerm);
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.clear();
    }
    this.router.navigate(['/layout/movies']);
  }
}

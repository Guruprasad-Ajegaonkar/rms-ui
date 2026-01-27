import { Component, OnInit, Output, EventEmitter, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard-home.component.html',
  styleUrls: ['./dashboard-home.component.css']
})
export class DashboardHomeComponent implements OnInit {
  @Output() searchTermChange = new EventEmitter<string>();

  user: any = {};
  selectedCity = '';
  showCityPopup = false;
  citySearch = '';
  searchTerm = '';

  cities: string[] = [
    'Mumbai', 'Delhi-NCR', 'Bengaluru', 'Hyderabad', 'Chennai', 
    'Pune', 'Kolkata', 'Ahmedabad', 'Chandigarh', 'Kochi'
  ];
  filteredCities: string[] = [...this.cities];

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

  toggleCityPopup() {
    this.showCityPopup = !this.showCityPopup;
  }

  selectCity(city: string) {
    this.selectedCity = city;
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('selectedCity', city);
    }
    this.showCityPopup = false;
    this.citySearch = '';
    this.filteredCities = [...this.cities];
  }

  filterCities() {
    this.filteredCities = this.cities.filter(city =>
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
    this.router.navigate(['/login']);
  }
}

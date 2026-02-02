import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TheaterService } from '../../../services/theater';

@Component({
  selector: 'app-theater-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './theater-list.html',
  styleUrls: ['./theater-list.css']
})
export class TheaterListComponent implements OnInit {

  theaters: any[] = [];
  loading = true;
  errorMessage = '';
  selectedCity = 'Pune';

  constructor(
    private theaterService: TheaterService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadTheaters();
  }

  loadTheaters(): void {
    this.loading = true;
    this.errorMessage = '';

    this.theaterService.getAllTheaters().subscribe({
      next: (data) => {
        this.theaters = data ?? [];
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load theaters';
        this.loading = false;
      }
    });
  }

  openTheater(theater: any): void {
    // console.log("Theater id is:", theater.id);
    // console.log("Theater id is:", theater.theaterId);

    this.router.navigate(['/theater', theater.theaterId, 'shows']);
  }
}

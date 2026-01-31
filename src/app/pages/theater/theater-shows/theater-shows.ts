import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-theater-shows',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './theater-shows.html',
  styleUrls: ['./theater-shows.css']
})
export class TheaterShowsComponent {

  movies = [
    {
      name: 'Salaar',
      language: 'Hindi',
      shows: ['10:30 AM', '1:45 PM', '5:00 PM', '9:30 PM']
    },
    {
      name: 'Dunki',
      language: 'Hindi',
      shows: ['11:00 AM', '2:15 PM', '6:00 PM']
    },
    {
      name: 'Avatar 2',
      language: 'English',
      shows: ['12:00 PM', '4:00 PM', '8:00 PM']
    }
  ];
}

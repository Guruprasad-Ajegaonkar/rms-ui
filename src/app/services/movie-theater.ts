import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MovieTheaterService {

  getMovie(movieId: string) {
    return {
      id: '695e1f843059e21f0bdbebba',
      name: 'Krantijyoti Vidyalay Marathi Madhyam',
      language: 'Marathi',
      genre: 'Drama',
      duration: '2h 15m',
      poster: 'https://via.placeholder.com/180x260',
      description: 'A powerful inspirational Marathi movie.'
    };
  }
}

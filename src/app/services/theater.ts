import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TheaterService {

  private baseUrl = 'http://localhost:9091/api/v1/theaters';
  private movieUrl = 'http://localhost:9091/api/v1/movies';
  private showUrl = 'http://localhost:9091/api/v1/shows';

  constructor(private http: HttpClient) {}

  // Save a theater
  saveTheater(payload: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/saveTheaters`, payload);
  }

  // Get all theaters
  getAllTheaters(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/getAllTheaters`);
  }

  // ADDED — REQUIRED for payment page
  getTheaterById(theaterId: string) {
    return this.http.get<any>(`${this.baseUrl}/${theaterId}`);
  }

  getShows(movieId: string, city: string, date: string) {

    return this.http.get<any[]>(
      `${this.showUrl}/search?movieId=${movieId}&city=${city}&date=${date}`
    );
  }

  // ADDED — MOST IMPORTANT for payment page
  getShowById(showId: string) {
    return this.http.get<any>(`${this.showUrl}/${showId}`);
  }

  getMovieById(movieId: string) {
    return this.http.get<any>(`${this.movieUrl}/${movieId}`);
  }
}

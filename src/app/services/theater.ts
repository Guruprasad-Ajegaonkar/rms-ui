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

  // Get theaters by city dynamically
  getTheatersByCityandMovie(city: string, movieId: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.showUrl}/theaters?movieId=${movieId}&city=${city}`
    );
  }
// /theaters?movieId=695e1f843059e21f0bdbebba&city=Pune

  // Get movie details by movieId
  // getMovieById(movieId: string): Observable<any> {
  //   return this.http.get<any>(`${this.movieUrl}/${movieId}`);
  // }

  getMovieById(movieId: string) {
    return this.http.get<any>(`${this.movieUrl}/${movieId}`);
  }
}

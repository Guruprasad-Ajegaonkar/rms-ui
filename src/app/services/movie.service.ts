import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private apiUrl='http://localhost:9091/api/v1/movies/getAllMovies';
  constructor(private http:HttpClient){}


    getAllMovies() {
    return this.http.get<any>(this.apiUrl);
  }

  
}

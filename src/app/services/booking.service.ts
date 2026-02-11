import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  private baseUrl = 'http://localhost:9091/api/v1/bookings';

  constructor(private http: HttpClient) {}

  createSession(data: any): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/session`,
      data
    );
  }
}

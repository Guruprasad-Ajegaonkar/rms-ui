import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
 
@Injectable({
  providedIn: 'root'
})
export class SeatInventoryService {
 
  private BASE_URL = 'http://localhost:9091/api/v1/seats';
 
  constructor(private http: HttpClient) {}
 
  // ============================
  // Get seats by showId
  // ============================
  getSeatsByShow(showId: string): Observable<any> {
    return this.http.get(`${this.BASE_URL}/show/${showId}`);
  }
 
  // ============================
  // Lock seats
  // ============================
  lockSeats(payload: {
    showId: string;
    seatNumber: string[];
  }): Observable<any> {
    return this.http.post(`${this.BASE_URL}/lock`, payload);
  }
 
  // ============================
  // Release seats (timer expire)
  // ============================
  releaseSeats(payload: {
    showId: string;
    seatNumber: string[];
  }): Observable<any> {
    return this.http.post(`${this.BASE_URL}/release`, payload);
  }
 
  // ============================
  // Confirm seats (payment success)
  // ============================
  confirmSeats(payload: {
    showId: string;
    seatNumber: string[];
  }): Observable<any> {
    return this.http.post(`${this.BASE_URL}/confirm`, payload);
  }
 
}
 
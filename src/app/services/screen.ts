import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ScreenService {

  private baseUrl = 'http://localhost:9090/api/v1/screens';

  constructor(private http: HttpClient) {}

  saveScreens(payload: any[]): Observable<any> {
    return this.http.post(`${this.baseUrl}/saveScreens`, payload);
  }
}

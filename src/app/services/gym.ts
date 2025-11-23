import {inject, Injectable} from '@angular/core';
import {GymlocationInfo} from '../interfaces/gymlocation';
import {Observable} from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GymService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/gyms';


  getAllGymLocations(): Observable<GymlocationInfo[]> {
    return this.http.get<GymlocationInfo[]>(this.url);
  }

  getGymLocation(id: number): Observable<GymlocationInfo> {
    return this.http.get<GymlocationInfo>(`${this.url}/${id}`);
  }

  getGymImage(filename: string | undefined): Observable<Blob> {
    return this.http.get(`${this.url}/images/${filename}`, {
      responseType: 'blob'
    });
  }

  joinGym(id: number): Observable<void> {
    return this.http.post<void>(`${this.url}/${id}`, null);
  }


}

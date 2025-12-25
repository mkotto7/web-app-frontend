import {inject, Injectable} from '@angular/core';
import {GymLocationInfo} from '../interfaces/gym-location-interface';
import {Observable} from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GymService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/gyms';


  getAllGymLocations(): Observable<GymLocationInfo[]> {
    return this.http.get<GymLocationInfo[]>(this.url);
  }

  getGymLocation(id: number): Observable<GymLocationInfo> {
    return this.http.get<GymLocationInfo>(`${this.url}/${id}`);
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

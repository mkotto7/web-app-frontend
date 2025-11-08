import {inject, Injectable} from '@angular/core';
import { TrainerDetailsInfo } from '../interfaces/trainer-details-interface'
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TrainerService {
  private url = '/api/trainers'
  private http = inject(HttpClient)
  private bookingUrl = 'api/booking'

  getAllTrainers(): Observable<TrainerDetailsInfo[]> {
    return this.http.get<TrainerDetailsInfo[]>(`${this.url}`)
  }
}

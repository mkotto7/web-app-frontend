import {inject, Injectable} from '@angular/core';
import { TrainerDetailsInfo } from '../interfaces/trainer-details-interface'
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {TrainerView} from '../components/trainer-view/trainer-view';

@Injectable({
  providedIn: 'root'
})
export class TrainerService {
  private url = '/api/trainers'
  private http = inject(HttpClient)

  getAllTrainers(): Observable<TrainerDetailsInfo[]> {
    return this.http.get<TrainerDetailsInfo[]>(`${this.url}`)
  }
}

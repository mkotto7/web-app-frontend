import {inject, Injectable} from '@angular/core';
import {Page, TrainerDetailsInfo} from '../interfaces/trainer-details-interface'
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TrainerService {
  private readonly url = '/api/trainers'
  private readonly http = inject(HttpClient)
  private readonly bookingUrl = 'api/booking'

  getTrainers(
    userName: string,
    page: number = 0,
    size: number = 5,
    sort?: string
  ): Observable<Page<TrainerDetailsInfo>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);

    if (userName) params = params.set('username', userName);
    if (sort) params = params.set('sort', sort);

    return this.http.get<Page<TrainerDetailsInfo>>(this.url, { params });
  }

}

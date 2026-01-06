import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {TrainerReviewInfo, TrainerReviewResponseDto} from '../interfaces/trainer-review-interface';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TrainerReviewService {
  private  readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/trainers';

  createTrainerReview(reviewData: TrainerReviewInfo): Observable<any> {
    return this.http.post(`${this.apiUrl}/reviews`, reviewData)
  }

  fetchTrainerReviews(trainerId: string): Observable<TrainerReviewResponseDto[]> {
    return this.http.get<TrainerReviewResponseDto[]>(`${this.apiUrl}/${trainerId}/reviews`)
  }

}


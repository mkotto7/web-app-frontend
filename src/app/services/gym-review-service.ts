import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GymReviewRequestInfo, GymReviewResponseInfo } from '../interfaces/gym-review-interface';

@Injectable({
  providedIn: 'root'
})
export class GymReviewService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/gyms';

  getGymReviewsById(gymId: number): Observable<GymReviewResponseInfo[]> {
    return this.http.get<GymReviewResponseInfo[]>(`${this.apiUrl}/${gymId}/reviews`);
  }

  createGymReview(reviewData: GymReviewRequestInfo): Observable<any> {
    return this.http.post(`${this.apiUrl}/reviews`, reviewData);
  }
}

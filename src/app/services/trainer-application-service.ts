import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TrainerApplicationService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/trainers/apply';

  applyForTrainer(specialty: string): Observable<void> {
    return this.http.post<void>(this.url, { specialty });
  }
}

import { Injectable } from '@angular/core';
import { TrainerDetailsInfo } from '../interfaces/trainer-details-interface'

@Injectable({
  providedIn: 'root'
})
export class TrainerService {
  private url = '/api/trainers'

  async getAllTrainers(): Promise<TrainerDetailsInfo[]> {
    const data = await fetch(this.url);
    return (await data.json()) ?? [];
  }
}

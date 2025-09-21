import {Injectable} from '@angular/core';
import {GymlocationInfo} from '../interfaces/gymlocation';

@Injectable({
  providedIn: 'root'
})
export class GymService {
  private url = '/api/gyms';


  async getAllGymLocations(): Promise<GymlocationInfo[]> {
    const data = await fetch(this.url);
    return (await data.json()) ?? [];
  }


}

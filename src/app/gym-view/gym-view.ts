import {Component, inject} from '@angular/core';
import {GymLocation} from '../gym-location/gym-location';
import {GymlocationInfo} from '../interfaces/gymlocation'
import {GymService} from '../services/gym'

@Component({
  selector: 'app-gym-view',
  imports: [GymLocation],
  templateUrl: './gym-view.html',
  styleUrl: './gym-view.css'
})
export class GymView {
  gymLocations: GymlocationInfo[] = [];
  gymService: GymService = inject(GymService);

  constructor() {
    this.loadGyms();
  }

  async loadGyms() {
    this.gymLocations = await this.gymService.getAllGymLocations();
  }
}

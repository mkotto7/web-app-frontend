import {Component, inject} from '@angular/core';
import {GymLocation} from '../gym-location/gym-location';
import {GymLocationInfo} from '../../../interfaces/gym-location-interface'
import {GymService} from '../../../services/gym-service'

@Component({
  selector: 'app-gym-list',
  imports: [GymLocation],
  templateUrl: './gym-view.html',
})
export class GymView {
  gymLocations: GymLocationInfo[] = [];
  private readonly gymService: GymService = inject(GymService);

  constructor() {
    this.gymService.getAllGymLocations().subscribe({
      next: (gymLocationInfo: GymLocationInfo[]) => {
        this.gymLocations = gymLocationInfo;
      },
      error: (err) => console.error('Error loading gyms:', err)
    });
  }
}

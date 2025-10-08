import {Component, inject} from '@angular/core';
import {GymLocation} from '../gym-location/gym-location';
import {GymlocationInfo} from '../../interfaces/gymlocation'
import {GymService} from '../../services/gym'

@Component({
  selector: 'app-gym-view',
  imports: [GymLocation],
  templateUrl: './gym-view.html',
  styleUrl: './gym-view.css'
})
export class GymView {
  gymLocations: GymlocationInfo[] = [];
  private gymService: GymService = inject(GymService);

  constructor() {
    this.gymService.getAllGymLocations().subscribe({
      next: (gymLocationInfo: GymlocationInfo[]) => {
        this.gymLocations = gymLocationInfo;
      },
      error: (err) => console.error('Error loading gyms:', err)
    });
  }
}

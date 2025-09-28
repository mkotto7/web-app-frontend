import {Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {GymService} from '../../services/gym';
import {GymlocationInfo} from '../../interfaces/gymlocation';

@Component({
  selector: 'app-gym-details',
  imports: [],
  templateUrl: './gym-details.html',
  styleUrl: './gym-details.css'
})
export class GymDetails {
  route: ActivatedRoute = inject(ActivatedRoute);
  gymLocationId = -1;

  constructor() {
    this.gymLocationId = Number(this.route.snapshot.params['id']);
  }
}

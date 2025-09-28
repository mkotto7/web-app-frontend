import {Component, input} from '@angular/core';
import {GymlocationInfo} from '../../interfaces/gymlocation';
import {RouterLink} from '@angular/router';
@Component({
  selector: 'app-gym-location',
  imports: [
    RouterLink
  ],
  templateUrl: './gym-location.html',
  styleUrl: './gym-location.css'
})
export class GymLocation {
  gymLocation = input.required<GymlocationInfo>();
}

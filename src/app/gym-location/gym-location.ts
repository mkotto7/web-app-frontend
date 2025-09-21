import {Component, input} from '@angular/core';
import {GymlocationInfo} from '../interfaces/gymlocation';
@Component({
  selector: 'app-gym-location',
  imports: [],
  templateUrl: './gym-location.html',
  styleUrl: './gym-location.css'
})
export class GymLocation {
  gymLocation = input.required<GymlocationInfo>();
}

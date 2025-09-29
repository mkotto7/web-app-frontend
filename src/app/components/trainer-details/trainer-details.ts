import { Component, input } from '@angular/core';
import { TrainerDetailsInfo } from '../../interfaces/trainer-details-interface'

@Component({
  selector: 'app-trainer-details',
  imports: [],
  templateUrl: './trainer-details.html',
  styleUrl: './trainer-details.css'
})
export class TrainerDetails {
  trainerDetails = input.required<TrainerDetailsInfo>();
}

import {Component, inject} from '@angular/core';
import {TrainerService} from '../../services/trainer-service'
import {TrainerDetails} from '../trainer-details/trainer-details'
import {TrainerDetailsInfo} from '../../interfaces/trainer-details-interface'

@Component({
  selector: 'app-trainer-view',
  imports: [TrainerDetails],
  templateUrl: './trainer-view.html',
  styleUrl: './trainer-view.css'
})
export class TrainerView {
  trainerDetailsList: TrainerDetailsInfo[] = [];
  trainerService: TrainerService = inject(TrainerService);

  constructor() {
    this.trainerService.getAllTrainers().subscribe({
      next: (TrainerDetailsInfo: TrainerDetailsInfo[]) => {
        this.trainerDetailsList = TrainerDetailsInfo;
      },
      error: (err) => console.error('Error loading trainers:', err)
    });


    }
}

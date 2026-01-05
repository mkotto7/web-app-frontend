import {Component, inject, OnInit} from '@angular/core';
import { TrainerService } from '../../../services/trainer-service';
import { TrainerDetails } from '../trainer-details/trainer-details';
import { Page, TrainerDetailsInfo } from '../../../interfaces/trainer-details-interface';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-trainer-view',
  imports: [TrainerDetails, FormsModule],
  templateUrl: './trainer-view.html',
})
export class TrainerView implements OnInit {
  trainerDetailsList: TrainerDetailsInfo[] = [];
  trainerService = inject(TrainerService);

  page = 0;
  size = 5;
  totalPages = 0;
  sort = 'rating,desc';

  searchQuery = '';

  ngOnInit() {
    this.loadTrainers();
  }

  loadTrainers(): void {
    this.trainerService
      .getTrainers(
        this.searchQuery,
        this.page,
        this.size,
        this.sort
      )
      .subscribe({
        next: (data: Page<TrainerDetailsInfo>) => {
          this.trainerDetailsList = data.content;
          this.totalPages = data.totalPages;
        },
      });
  }
  trainerTrackBy(index: number, trainer: TrainerDetailsInfo) {
    return trainer.trainerId;
  }

  onSearchChange(): void {
    this.page = 0;
    this.loadTrainers();
  }

  onPageChange(newPage: number): void {
    if (newPage < 0 || newPage >= this.totalPages) return;
    this.page = newPage;
    this.loadTrainers();
  }
}

import {Component, inject, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {TrainerReviewService} from '../../../services/trainer-review-service';
import {TrainerReviewResponseDto} from '../../../interfaces/trainer-review-interface';

@Component({
  selector: 'app-trainer-profile-reviews',
  imports: [],
  templateUrl: './trainer-profile-reviews.html',
})
export class TrainerProfileReviews implements  OnInit{
  private  readonly route = inject(ActivatedRoute)
  private readonly trainerReviewService = inject(TrainerReviewService)
  reviews: TrainerReviewResponseDto[] = [];

  ngOnInit() {
    this.loadReviews()

  }
  loadReviews(): void {
    this.trainerReviewService.fetchTrainerReviews(Number(this.route.snapshot.paramMap.get("trainerId"))).subscribe({
      next: (data) => {
        this.reviews = data;
      },
      error: (err: any) => console.error('failed to load reviews', err)
    });
  }

}

import {Component, inject, OnInit} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {GymLocationInfo} from '../../interfaces/gym-location-interface';
import {GymService} from '../../services/gym-service';
import { ReviewService } from '../../services/review-service';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { GymReviewResponseInfo, GymReviewRequestInfo } from '../../interfaces/gym-review-interface';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-gym-details',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './gym-details.html',
})
export class GymDetails implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly gymService = inject(GymService);
  private readonly reviewService = inject(ReviewService);
  private readonly fb = inject(FormBuilder)

  gymLocation?: GymLocationInfo;
  gymImageUrl?: string;

  reviews: GymReviewResponseInfo[] = [];
  reviewForm: FormGroup;

  constructor() {
    this.reviewForm = this.fb.group({
      rating: [null, [Validators.required, Validators.min(1), Validators.max(5)]],
      comment: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  ngOnInit() {
    const navState = history.state;
    if (navState?.gymLocation) {
      this.gymLocation = navState.gymLocation;
      this.gymImageUrl = navState.gymImageUrl;
      this.loadReviews();
    } else {
      const id = Number(this.route.snapshot.paramMap.get('id'));
      this.gymService.getGymLocation(id).subscribe({
        next: (gym) => {
          this.gymLocation = gym;
          if (gym.gymImageUrl) {
            this.gymService.getGymImage(gym.gymImageUrl).subscribe({
              next: (blob) => (this.gymImageUrl = URL.createObjectURL(blob)),
              error: (err) => console.error('Failed to load image', err),
            });
          }
        },
        error: (err) => console.error('Failed to load gym:', err),
      });
    }
  }

  joinGym(): void {
    if (!this.gymLocation) return;
    this.gymService.joinGym(this.gymLocation.id).subscribe({
      next: () => alert("success"), error: err => console.error("fail")
    })
  }

  loadReviews(): void {
    if (!this.gymLocation) return;

    this.reviewService.getGymReviewsById(this.gymLocation.id).subscribe({
      next: (data) => {
        this.reviews = data;
      },
      error: (err: any) => console.error('Failed to load reviews:', err),
    });
  }

  submitReview(): void {
    this.reviewForm.markAllAsTouched();

    if (this.reviewForm.invalid || !this.gymLocation) {
      return;
    }

    const reviewData: GymReviewRequestInfo = {
      gymId: this.gymLocation.id,
      rating: this.reviewForm.value.rating,
      comment: this.reviewForm.value.comment,
    };

    this.reviewService.createGymReview(reviewData).subscribe({
      next: () => {
        alert('Review submitted successfully!');
        this.reviewForm.reset();
        this.loadReviews();
      },
      error: (err: any) => {
        console.error('Failed to submit review:', err);
        alert('Failed to submit review. Please try again.');
      },
    });
  }
}

import {Component, EventEmitter, Input, inject, Output} from '@angular/core';
import {
  FormBuilder,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import {TrainerReviewService} from '../../../services/trainer-review-service';
import {TrainerReviewInfo} from '../../../interfaces/trainer-review-interface';

@Component({
  selector: 'app-booking-trainer-review',
  standalone: true,
  imports: [ReactiveFormsModule,],
  templateUrl: './booking-trainer-review.html'
})
export class BookingTrainerReview {
  @Input({ required: true }) trainerId!: number;
  @Output() closeForm = new EventEmitter<void>();

  private readonly fb = inject(FormBuilder);
  private readonly reviewService = inject(TrainerReviewService);

  isSubmitting = false;
  submitError: string | null = null;
  submitSuccess = false;

  reviewForm = this.fb.nonNullable.group({
    rating: [0, [Validators.required, Validators.min(1), Validators.max(5)]],
    comment: ['', [Validators.required, Validators.minLength(5)]]
  });

  submit() {
    if (this.reviewForm.invalid || this.isSubmitting) return;

    this.isSubmitting = true;
    this.submitError = null;

    const reviewData: TrainerReviewInfo = {
      trainerId: this.trainerId,
      rating: this.reviewForm.value.rating!,
      comment: this.reviewForm.value.comment!
    };

    this.reviewService.createTrainerReview(reviewData).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.submitSuccess = true;
        this.reviewForm.reset({ rating: 0, comment: '' });
        this.closeForm.emit()
      },
      error: (err) => {
        this.isSubmitting = false;
        this.submitError =
          err.error?.message || 'Failed to submit review';
      }
    });
  }
  cancel() {
    this.closeForm.emit();
  }
}

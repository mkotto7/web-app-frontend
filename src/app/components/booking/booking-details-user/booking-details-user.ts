import {Component, computed, EventEmitter, inject, Input, Output, signal} from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { BookingPersonalData } from '../../../interfaces/booking-interface';
import { BookingService } from '../../../services/booking-service';
import {BookingTrainerReview} from '../booking-trainer-review/booking-trainer-review';

@Component({
  selector: 'app-booking-details-user',
  standalone: true,
  imports: [DatePipe, NgClass, BookingTrainerReview],
  templateUrl: 'booking-details-user.html'
})
export class BookingDetailsUser {
  @Input({ required: true }) booking!: BookingPersonalData;
  @Output() eventSuccess = new EventEmitter<number>();
  @Output() leaveReview = new EventEmitter<number>();

  private readonly bookingService = inject(BookingService);

  isConfirming = signal(false);
  isCancelling = signal(false);
  errorMessage = signal<string | null>(null);
  isCancelled = signal(false);
  isReviewOpen = signal(false)

  handleCancelClick() {
    if (this.errorMessage()) {
      this.resetState();
      return;
    }

    if (!this.isConfirming()) {
      this.isConfirming.set(true);
      return;
    }

    this.performCancel();
  }

  canLeaveReview = computed(() => {
    if (!this.booking?.date) return false;

    const bookingDate = new Date(this.booking.date);
    const now = new Date();

    return bookingDate < now && !this.isCancelled();
  });
  handleLeaveReview() {
    this.isReviewOpen.set(true)
  }


  performCancel() {
    this.isCancelling.set(true);
    this.errorMessage.set(null);

    this.bookingService.cancelBooking(this.booking.id).subscribe({
      next: () => {
        this.isCancelling.set(false);
        this.isCancelled.set(true);
        setTimeout(() => { this.eventSuccess.emit(this.booking.id); }, 2900)
      },
      error: (err) => {
        this.isCancelling.set(false);
        this.errorMessage.set(err.error?.message || "Cancellation failed");
      }
    });
  }

  resetState() {
    this.isConfirming.set(false);
    this.isCancelling.set(false);
    this.errorMessage.set(null);
  }
}
